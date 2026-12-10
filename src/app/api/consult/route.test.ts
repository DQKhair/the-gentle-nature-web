import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "@/features/shop/api/products";
import { POST } from "./route";

const post = (body: unknown) =>
  POST(
    new Request("http://test/api/consult", {
      method: "POST",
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
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "12345");
    fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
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
});
