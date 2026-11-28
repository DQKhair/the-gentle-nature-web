import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider } from "@/features/shop/components/CartContext";
import { getChatSuggestions } from "../api/chatData";
import { FALLBACK_TEXT } from "../chatEngine";
import { GREETING_TEXT } from "../hooks/useChat";
import { ChatWidget } from "./ChatWidget";
import { POST } from "@/app/api/chat/route";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("ChatWidget", async () => {
  const suggestions = await getChatSuggestions();

  beforeEach(() => {
    // route the widget's fetch straight to the real route handler
    vi.stubGlobal("fetch", (_url: string, init: RequestInit) =>
      POST(
        new Request("http://test/api/chat", {
          method: "POST",
          body: init.body as string,
        }),
      ),
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const openChat = () => {
    render(
      <CartProvider>
        <ChatWidget suggestions={suggestions} />
      </CartProvider>,
    );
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

  it("answers a clicked suggestion", async () => {
    const dialog = openChat();
    const question = suggestions.find(
      (s) => s.id === "daily-sunscreen",
    )!.question;
    fireEvent.click(within(dialog).getByRole("button", { name: question }));
    expect(within(dialog).getByText(question)).toBeTruthy();
    await waitFor(() =>
      expect(
        within(dialog).getByText(/^Kem chống nắng Antisun có chỉ số SPF50\+/),
      ).toBeTruthy(),
    );
    expect(
      within(dialog).getByRole("link", { name: /Kem chống nắng Antisun/ }),
    ).toBeTruthy();
  });

  it("suggests questions while typing and sends a typed message", async () => {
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
        within(dialog).getByRole("button", { name: "Mở giỏ hàng" }),
      ).toBeTruthy(),
    );
  });

  it("apologises when nothing matches the question", async () => {
    const dialog = openChat();
    const input = within(dialog).getByLabelText("Nhập câu hỏi");
    fireEvent.change(input, { target: { value: "giá vàng hôm nay" } });
    fireEvent.submit(input.closest("form")!);
    await waitFor(() =>
      expect(within(dialog).getByText(FALLBACK_TEXT)).toBeTruthy(),
    );
    expect(
      FALLBACK_TEXT.startsWith(
        "Xin lỗi bạn, hiện tại hệ thống chưa tìm thấy thông tin",
      ),
    ).toBe(true);
  });

  it("closes with Escape", async () => {
    openChat();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
