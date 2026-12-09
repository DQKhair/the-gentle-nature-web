import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "@/features/shop/api/products";
import { MotionProvider } from "@/features/shop/components/MotionProvider";
import { formatPrice, hasVariants } from "@/features/shop/products";
import { ConsultButton } from "./ConsultButton";
import { ConsultDialog } from "./ConsultDialog";
import { ConsultProvider } from "./ConsultContext";

describe("consult dialog", async () => {
  const [first, second] = await getProducts();
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue(
      new Response(JSON.stringify({ status: "sent" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const giveConsent = (dialog: HTMLElement) =>
    fireEvent.click(within(dialog).getByRole("checkbox", { name: /Chính sách bảo mật/ }));

  const renderDialog = () => {
    render(
      <MotionProvider>
        <ConsultProvider>
          <ConsultButton selections={[{ product: first }, { product: second }]} />
          <ConsultDialog />
        </ConsultProvider>
      </MotionProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Cần tư vấn" }));
    return screen.getByRole("dialog", { name: "Nhận tư vấn" });
  };

  it("shows the chosen products without asking the visitor to type them", () => {
    const dialog = renderDialog();
    for (const product of [first, second]) {
      expect(within(dialog).getByText(product.name)).toBeTruthy();
      expect(dialog.textContent).toContain(formatPrice(product.price));
    }
  });

  it("rejects a bad phone number without calling the API", () => {
    const dialog = renderDialog();
    fireEvent.change(within(dialog).getByLabelText(/Tên của bạn/), {
      target: { value: "An" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "123" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }));
    expect(within(dialog).getByRole("alert").textContent).toContain("10 số");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("asks for the name before sending", () => {
    const dialog = renderDialog();
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "0912345678" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }),
    );
    expect(within(dialog).getByRole("alert").textContent).toContain("tên");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("asks for consent to the privacy policy before sending", () => {
    const dialog = renderDialog();
    fireEvent.change(within(dialog).getByLabelText(/Tên của bạn/), {
      target: { value: "An" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "0912345678" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }),
    );
    expect(within(dialog).getByRole("alert").textContent).toContain("Chính sách bảo mật");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(
      within(dialog).getByRole("link", { name: "Chính sách bảo mật" }).getAttribute("href"),
    ).toBe("/privacy-policy");
  });

  it("sends the request with the product slugs and confirms", async () => {
    const dialog = renderDialog();
    fireEvent.change(within(dialog).getByLabelText(/Tên của bạn/), {
      target: { value: "An" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "0912 345 678" },
    });
    giveConsent(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }));

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toContain("0912345678"),
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/consult");
    expect(JSON.parse(init.body)).toEqual({
      name: "An",
      phone: "0912345678",
      website: "",
      consent: true,
      items: [{ slug: first.slug }, { slug: second.slug }],
    });
  });

  it("shows the server message when sending fails", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ message: "Chưa gửi được yêu cầu" }), {
        status: 502,
      }),
    );
    const dialog = renderDialog();
    fireEvent.change(within(dialog).getByLabelText(/Tên của bạn/), {
      target: { value: "An" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "0912345678" },
    });
    giveConsent(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }));
    await waitFor(() =>
      expect(within(dialog).getByRole("alert").textContent).toContain(
        "Chưa gửi được yêu cầu",
      ),
    );
  });

  it("lets the visitor pick the variant inside the form", async () => {
    const withVariants = (await getProducts()).find(hasVariants)!;
    const [, other] = withVariants.variants;
    render(
      <MotionProvider>
        <ConsultProvider>
          <ConsultButton selections={[{ product: withVariants }]} />
          <ConsultDialog />
        </ConsultProvider>
      </MotionProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Cần tư vấn" }));
    const dialog = screen.getByRole("dialog", { name: "Nhận tư vấn" });
    fireEvent.click(within(dialog).getByRole("radio", { name: other.label }));
    fireEvent.change(within(dialog).getByLabelText(/Tên của bạn/), {
      target: { value: "An" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Số điện thoại/), {
      target: { value: "0912345678" },
    });
    giveConsent(dialog);
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Gửi yêu cầu tư vấn" }),
    );
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).items).toEqual([
      { slug: withVariants.slug, variantId: other.id },
    ]);
  });

  it("closes with Escape", async () => {
    renderDialog();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Nhận tư vấn" })).toBeNull(),
    );
  });
});
