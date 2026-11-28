import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { heroSlides } from "../content";
import { categories, filterProducts } from "../products";
import { CartProvider } from "./CartContext";
import { Header } from "./Header";
import { HeroSlider } from "./HeroSlider";
import { ProductGrid } from "./ProductGrid";

afterEach(cleanup);

describe("ProductGrid", () => {
  const renderShop = () =>
    render(
      <CartProvider>
        <Header />
        <ProductGrid />
      </CartProvider>,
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
