import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as consultStore from "@/features/consult/api/consultStore";
import { getProducts } from "@/features/shop/api/products";

const scheduledAfterCallbacks: Array<() => Promise<void> | void> = [];

vi.mock("next/server", () => ({
  after: (callback: () => Promise<void> | void) => {
    scheduledAfterCallbacks.push(callback);
  },
}));

const { POST } = await import("./route");

const post = (body: unknown, headers?: HeadersInit) =>
  POST(
    new Request("http://test/api/consult", {
      method: "POST",
      headers,
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

describe("POST /api/consult", async () => {
  const [product] = await getProducts();
  const validBody = {
    name: "An",
    phone: "0912345678",
    items: [{ slug: product.slug }],
    website: "",
    consent: true,
  };
  const fetchMock = vi.fn();

  beforeEach(() => {
    scheduledAfterCallbacks.length = 0;
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "12345");
    fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends the product name, price and phone to Telegram", async () => {
    const response = await post(validBody);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "sent" });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.telegram.org/bottest-token/sendMessage");
    const sent = JSON.parse(init.body);
    expect(sent.chat_id).toBe("12345");
    expect(sent.text).toContain(product.name);
    expect(sent.text).toContain("0912345678");
  });

  it("rejects invalid JSON, a bad phone and unknown products with 400", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post({ ...validBody, phone: "123" })).status).toBe(400);
    expect((await post({ ...validBody, consent: false })).status).toBe(400);
    expect(
      (await post({ ...validBody, items: [{ slug: "khong-co" }] })).status,
    ).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("ignores a filled honeypot without sending anything", async () => {
    const response = await post({ ...validBody, website: "http://spam" });
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 503 when Telegram is not configured", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    expect((await post(validBody)).status).toBe(503);
  });

  it("answers 502 when Telegram fails", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 500 }));
    expect((await post(validBody)).status).toBe(502);
  });

  it("sends through Zalo when CONSULT_CHANNEL is zalo", async () => {
    vi.stubEnv("CONSULT_CHANNEL", "zalo");
    vi.stubEnv("ZALO_BOT_TOKEN", "zalo-token");
    vi.stubEnv("ZALO_CHAT_ID", "abc.xyz");

    expect((await post(validBody)).status).toBe(200);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://bot-api.zaloplatforms.com/botzalo-token/sendMessage");
    const sent = JSON.parse(init.body);
    expect(sent.chat_id).toBe("abc.xyz");
    expect(sent.text).toContain("0912345678");
  });

  it("answers 503 when Zalo is selected but not configured", async () => {
    vi.stubEnv("CONSULT_CHANNEL", "zalo");
    expect((await post(validBody)).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 502 when Zalo reports ok: false", async () => {
    vi.stubEnv("CONSULT_CHANNEL", "zalo");
    vi.stubEnv("ZALO_BOT_TOKEN", "zalo-token");
    vi.stubEnv("ZALO_CHAT_ID", "abc.xyz");
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: false, description: "bad" }), { status: 200 }),
    );
    expect((await post(validBody)).status).toBe(502);
  });

  it("answers 502 for an unknown CONSULT_CHANNEL", async () => {
    vi.stubEnv("CONSULT_CHANNEL", "sms");
    expect((await post(validBody)).status).toBe(502);
  });

  describe("with Neon Postgres storage and rate limiting", () => {
    beforeEach(() => {
      vi.stubEnv("DATABASE_URL", "postgresql://test:test@localhost/neondb");
      vi.stubEnv("CONSULT_CHANNEL", "zalo");
      vi.stubEnv("ZALO_BOT_TOKEN", "zalo-token");
      vi.stubEnv("ZALO_CHAT_ID", "abc.xyz");
    });

    it("returns 429 and skips saving or notifying when rate-limited", async () => {
      vi.spyOn(consultStore, "checkConsultRateLimit").mockResolvedValue({
        allowed: false,
        reason: "phone-cooldown",
        message: consultStore.PHONE_COOLDOWN_MESSAGE,
      });
      const saveSpy = vi.spyOn(consultStore, "saveConsultRequest");

      const response = await post(validBody, {
        "x-forwarded-for": "203.0.113.10",
      });
      expect(response.status).toBe(429);
      expect(await response.json()).toEqual({
        message: consultStore.PHONE_COOLDOWN_MESSAGE,
      });
      expect(saveSpy).not.toHaveBeenCalled();
      expect(scheduledAfterCallbacks).toHaveLength(0);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns 200 immediately after saving and delivers Zalo in the background via after()", async () => {
      vi.spyOn(consultStore, "checkConsultRateLimit").mockResolvedValue({
        allowed: true,
      });
      const saveSpy = vi
        .spyOn(consultStore, "saveConsultRequest")
        .mockResolvedValue(42);
      const sentSpy = vi
        .spyOn(consultStore, "markConsultNotificationSent")
        .mockResolvedValue();

      const response = await post(validBody, {
        "x-forwarded-for": "203.0.113.10",
      });
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ status: "saved" });
      expect(saveSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "An",
          phone: "0912345678",
          notificationChannel: "zalo",
        }),
      );
      // Zalo has not blocked the response yet.
      expect(fetchMock).not.toHaveBeenCalled();
      expect(scheduledAfterCallbacks).toHaveLength(1);

      await scheduledAfterCallbacks[0]();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(sentSpy).toHaveBeenCalledWith(42);
    });

    it("marks the saved lead as failed in the background when Zalo bot fails", async () => {
      vi.spyOn(consultStore, "checkConsultRateLimit").mockResolvedValue({
        allowed: true,
      });
      vi.spyOn(consultStore, "saveConsultRequest").mockResolvedValue(99);
      const failedSpy = vi
        .spyOn(consultStore, "markConsultNotificationFailed")
        .mockResolvedValue();
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ ok: false, description: "bot offline" }), {
          status: 500,
        }),
      );

      const response = await post(validBody);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ status: "saved" });
      expect(scheduledAfterCallbacks).toHaveLength(1);

      await scheduledAfterCallbacks[0]();
      expect(failedSpy).toHaveBeenCalledWith(
        99,
        expect.stringContaining("bot offline"),
      );
    });

    it("falls back to direct Zalo delivery if Postgres is temporarily unreachable", async () => {
      vi.spyOn(consultStore, "checkConsultRateLimit").mockRejectedValue(
        new Error("connection timeout"),
      );

      const response = await post(validBody);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ status: "sent" });
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
});
