import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { heroSlides, reviews } from "../content";
import { categories, filterProducts, formatPrice } from "../products";
import { CartProvider } from "./CartContext";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSlider } from "./HeroSlider";
import { MotionProvider } from "./MotionProvider";
import { NewsletterForm } from "./NewsletterForm";
import { ProductGrid } from "./ProductGrid";
import { Testimonials } from "./Testimonials";

afterEach(cleanup);

describe("ProductGrid", () => {
  const renderShop = () =>
    render(
      <MotionProvider>
        <CartProvider>
          <Header />
          <ProductGrid />
        </CartProvider>
      </MotionProvider>,
    );

  it("shows every product by default", () => {
    renderShop();
    expect(screen.getAllByRole("article")).toHaveLength(filterProducts("all").length);
  });

  it("filters products by category", () => {
    renderShop();
    const target = categories[0];
    fireEvent.click(screen.getByRole("button", { name: target.name }));
    expect(screen.getAllByRole("article")).toHaveLength(filterProducts(target.id).length);
  });

  it("adds to cart, updates the count and shows a toast", () => {
    renderShop();
    const [first] = screen.getAllByRole("article");
    fireEvent.click(within(first).getByRole("button", { name: "Thêm vào giỏ" }));
    expect(screen.getByTestId("cart-count").textContent).toBe("1");
    expect(screen.getByRole("status").textContent).toContain("Đã thêm");
  });

  it("opens CartDrawer, updates item quantities, removes items, and closes", async () => {
    renderShop();
    const firstProduct = filterProducts("all")[0];
    const [firstCard] = screen.getAllByRole("article");
    fireEvent.click(within(firstCard).getByRole("button", { name: "Thêm vào giỏ" }));

    fireEvent.click(screen.getByRole("button", { name: /Giỏ hàng/ }));
    const dialog = screen.getByRole("dialog", { name: "Giỏ hàng" });
    expect(within(dialog).getByText(firstProduct.name)).toBeTruthy();
    expect(within(dialog).getByTestId("cart-subtotal").textContent).toBe(
      formatPrice(firstProduct.price),
    );

    fireEvent.click(within(dialog).getByRole("button", { name: `Tăng số lượng ${firstProduct.name}` }));
    expect(screen.getByTestId("cart-count").textContent).toBe("2");
    expect(within(dialog).getByTestId("cart-subtotal").textContent).toBe(
      formatPrice(firstProduct.price * 2),
    );

    fireEvent.click(within(dialog).getByRole("button", { name: `Giảm số lượng ${firstProduct.name}` }));
    expect(screen.getByTestId("cart-count").textContent).toBe("1");

    fireEvent.click(within(dialog).getByRole("button", { name: `Xóa ${firstProduct.name}` }));
    expect(screen.getByTestId("cart-count").textContent).toBe("0");
    expect(within(dialog).getByText("Giỏ hàng đang trống")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Giỏ hàng" })).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: /Giỏ hàng/ }));
    expect(screen.getByRole("dialog", { name: "Giỏ hàng" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Đóng giỏ hàng" }));
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Giỏ hàng" })).toBeNull());
  });
});

describe("HeroSlider", () => {
  it("renders a single h1 and moves to the next slide", () => {
    render(<HeroSlider />);
    expect(screen.getAllByRole("heading", { level: 1, hidden: true })).toHaveLength(1);

    const slides = screen.getAllByTestId("hero-slide");
    expect(slides).toHaveLength(heroSlides.length);
    expect(slides[0].getAttribute("aria-hidden")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Slide sau" }));
    expect(slides[1].getAttribute("aria-hidden")).toBe("false");
    expect(slides[0].getAttribute("aria-hidden")).toBe("true");
  });
});

describe("Testimonials", () => {
  it("switches active review when clicking pagination dots", () => {
    const { container } = render(<Testimonials />);
    const figures = container.querySelectorAll("figure");
    expect(figures).toHaveLength(reviews.length);
    expect(figures[0].getAttribute("aria-hidden")).toBe("false");
    expect(figures[1].getAttribute("aria-hidden")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Đánh giá 2" }));
    expect(figures[1].getAttribute("aria-hidden")).toBe("false");
    expect(figures[0].getAttribute("aria-hidden")).toBe("true");
  });
});

describe("NewsletterForm", () => {
  it("shows confirmation message after submitting an email", () => {
    render(<NewsletterForm />);
    fireEvent.change(screen.getByLabelText("Nhận ưu đãi qua email"), {
      target: { value: "an@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Gửi" }));
    expect(screen.getByRole("status").textContent).toContain("an@example.com");
  });
});

describe("brand logo", () => {
  it("links the header logo to the top of the page with an accessible name", () => {
    render(
      <CartProvider>
        <Header />
      </CartProvider>,
    );
    expect(screen.getByRole("link", { name: /Tiệm Mộc Lành/ })).toBeTruthy();
  });

  it("shows the full logo with alt text in the footer", () => {
    render(<Footer />);
    expect(screen.getByAltText(/Logo Tiệm Mộc Lành/)).toBeTruthy();
  });
});