import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatPrice } from "@/features/shop/products";
import { FREE_SHIPPING_THRESHOLD } from "@/features/shop/shipping";
import { fixtureChatSuggestions, fixtureProducts } from "@/test/fixtures";
import { GREETING_TEXT } from "../hooks/useChat";
import type { ChatApiReply, ChatRequest } from "../types";
import { ChatWidget } from "./ChatWidget";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const sunscreen = fixtureProducts.find((p) => p.category === "sunscreen")!;
const FALLBACK = "Xin lỗi bạn, hiện tại hệ thống chưa tìm thấy thông tin phù hợp.";

/** Stands in for the API: a few prepared replies, chosen by the request body. */
function replyTo(request: ChatRequest): ChatApiReply {
  if ("topicId" in request && request.topicId === "daily-sunscreen") {
    return {
      topicId: "daily-sunscreen",
      text: `${sunscreen.name} dùng hằng ngày.`,
      products: [
        {
          slug: sunscreen.slug,
          name: sunscreen.name,
          price: sunscreen.price,
          image: sunscreen.images[0],
        },
      ],
      suggestions: [],
    };
  }
  if ("message" in request && request.message.includes("ship")) {
    return {
      topicId: "shipping-fee",
      text: "Miễn phí vận chuyển cho đơn từ {{freeShippingThreshold}}.",
      products: [],
      cta: "zalo",
      suggestions: [],
    };
  }
  return { text: FALLBACK, products: [], cta: "fanpage", suggestions: [] };
}

describe("ChatWidget", () => {
  const suggestions = fixtureChatSuggestions;
  const fetchMock = vi.fn(async (_url: string, init: RequestInit) =>
    Response.json({ reply: replyTo(JSON.parse(init.body as string)) }),
  );

  beforeEach(() => {
    fetchMock.mockClear();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const openChat = () => {
    render(<ChatWidget suggestions={suggestions} />);
    fireEvent.click(screen.getByRole("button", { name: "Mở chat tư vấn" }));
    return screen.getByRole("dialog", { name: /Chat tư vấn/ });
  };

  it("opens with a greeting and featured questions", () => {
    const dialog = openChat();
    expect(within(dialog).getByText(GREETING_TEXT)).toBeTruthy();
    const featured = suggestions.filter((s) => s.featured);
    expect(
      within(dialog).getByRole("button", { name: featured[0].question }),
    ).toBeTruthy();
  });

  it("sends a clicked suggestion as its topic id and links the recommended product", async () => {
    const dialog = openChat();
    const question = suggestions.find(
      (s) => s.id === "daily-sunscreen",
    )!.question;
    fireEvent.click(within(dialog).getByRole("button", { name: question }));
    expect(within(dialog).getByText(question)).toBeTruthy();
    await waitFor(() =>
      expect(
        within(dialog).getByText(`${sunscreen.name} dùng hằng ngày.`),
      ).toBeTruthy(),
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/chat");
    expect(JSON.parse(init.body as string)).toEqual({ topicId: "daily-sunscreen" });
    const link = within(dialog).getByRole("link", {
      name: (name) => name.includes(sunscreen.name),
    });
    expect(link.getAttribute("href")).toBe(`/products/${sunscreen.slug}`);
  });

  it("suggests questions while typing, sends the message and fills placeholders", async () => {
    const dialog = openChat();
    const input = within(dialog).getByLabelText("Nhập câu hỏi");
    fireEvent.change(input, { target: { value: "ship" } });
    const typed = within(dialog).getByRole("list", {
      name: "Gợi ý theo nội dung đang gõ",
    });
    expect(
      within(typed).getByRole("button", { name: /vận chuyển/ }),
    ).toBeTruthy();

    fireEvent.submit(input.closest("form")!);
    await waitFor(() =>
      expect(
        within(dialog).getByRole("link", { name: "Nhắn Zalo tư vấn" }),
      ).toBeTruthy(),
    );
    // formatPrice puts a no-break space before the currency sign, so compare the raw text.
    const price = formatPrice(FREE_SHIPPING_THRESHOLD);
    expect(
      within(dialog).getByText((_content, element) =>
        element?.tagName === "P" && element.textContent === `Miễn phí vận chuyển cho đơn từ ${price}.`,
      ),
    ).toBeTruthy();
  });

  it("shows the apology the API sends when nothing matches", async () => {
    const dialog = openChat();
    const input = within(dialog).getByLabelText("Nhập câu hỏi");
    fireEvent.change(input, { target: { value: "giá vàng hôm nay" } });
    fireEvent.submit(input.closest("form")!);
    await waitFor(() => expect(within(dialog).getByText(FALLBACK)).toBeTruthy());
  });

  it("closes with Escape", async () => {
    openChat();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
