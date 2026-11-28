import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getProducts } from "../api/products";
import {
  COMBO_DISCOUNT_PERCENT,
  heroSlides,
  reviews,
  skinCareComboSlugs,
} from "../content";
import {
  categories,
  filterProducts,
  formatPrice,
  hasVariants,
} from "../products";
import { CartProvider } from "./CartContext";
import { Categories } from "./Categories";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSlider } from "./HeroSlider";
import { MotionProvider } from "./MotionProvider";
import { NewsletterForm } from "./NewsletterForm";
import { ProductGrid } from "./ProductGrid";
import { Promo } from "./Promo";
import { Testimonials } from "./Testimonials";

afterEach(cleanup);

describe("ProductGrid", async () => {
  const products = await getProducts();
  const renderShop = () =>
    render(
      <MotionProvider>
        <CartProvider>
          <Header />
          <ProductGrid products={products} />
        </CartProvider>
      </MotionProvider>,
    );

  it("shows every product by default", () => {
    renderShop();
    expect(screen.getAllByRole("article")).toHaveLength(
      filterProducts(products, "all").length,
    );
  });

  it("filters products by category", () => {
    renderShop();
    const target = categories[0];
    fireEvent.click(screen.getByRole("button", { name: target.name }));
    expect(screen.getAllByRole("article")).toHaveLength(
      filterProducts(products, target.id).length,
    );
  });

  it("asks for the variant in a popup before adding a product that has variants", async () => {
    renderShop();
    const product = products.find(hasVariants)!;
    const [, second] = product.variants;
    const card = screen
      .getAllByRole("article")
      .find((article) => within(article).queryByText(product.name))!;
    fireEvent.click(within(card).getByRole("button", { name: "Thêm vào giỏ" }));

    const dialog = screen.getByRole("dialog", { name: product.name });
    expect(screen.getByTestId("cart-count").textContent).toBe("0");
    fireEvent.click(within(dialog).getByRole("radio", { name: second.label }));
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Thêm vào giỏ" }),
    );

    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: product.name })).toBeNull(),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("1");
    expect(screen.getByRole("status").textContent).toContain(second.label);
  });

  it("closes the variant popup without adding anything", async () => {
    renderShop();
    const product = products.find(hasVariants)!;
    const card = screen
      .getAllByRole("article")
      .find((article) => within(article).queryByText(product.name))!;
    fireEvent.click(within(card).getByRole("button", { name: "Thêm vào giỏ" }));
    fireEvent.click(screen.getByRole("button", { name: "Hủy" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: product.name })).toBeNull(),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("0");
  });

  it("adds to cart, updates the count and shows a toast", () => {
    renderShop();
    const [first] = screen.getAllByRole("article");
    fireEvent.click(
      within(first).getByRole("button", { name: "Thêm vào giỏ" }),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("1");
    expect(screen.getByRole("status").textContent).toContain("Đã thêm");
  });

  it("opens CartDrawer, updates item quantities, removes items, and closes", async () => {
    renderShop();
    const firstProduct = filterProducts(products, "all")[0];
    const [firstCard] = screen.getAllByRole("article");
    fireEvent.click(
      within(firstCard).getByRole("button", { name: "Thêm vào giỏ" }),
    );

    fireEvent.click(screen.getByRole("button", { name: /Giỏ hàng/ }));
    const dialog = screen.getByRole("dialog", { name: "Giỏ hàng" });
    expect(within(dialog).getByText(firstProduct.name)).toBeTruthy();
    expect(within(dialog).getByTestId("cart-subtotal").textContent).toBe(
      formatPrice(firstProduct.price),
    );

    fireEvent.click(
      within(dialog).getByRole("button", {
        name: `Tăng số lượng ${firstProduct.name}`,
      }),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("2");
    expect(within(dialog).getByTestId("cart-subtotal").textContent).toBe(
      formatPrice(firstProduct.price * 2),
    );

    fireEvent.click(
      within(dialog).getByRole("button", {
        name: `Giảm số lượng ${firstProduct.name}`,
      }),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("1");

    fireEvent.click(
      within(dialog).getByRole("button", { name: `Xóa ${firstProduct.name}` }),
    );
    expect(screen.getByTestId("cart-count").textContent).toBe("0");
    expect(within(dialog).getByText("Giỏ hàng đang trống")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Giỏ hàng" })).toBeNull(),
    );

    fireEvent.click(screen.getByRole("button", { name: /Giỏ hàng/ }));
    expect(screen.getByRole("dialog", { name: "Giỏ hàng" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Đóng giỏ hàng" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Giỏ hàng" })).toBeNull(),
    );
  });
});

describe("HeroSlider", async () => {
  const products = await getProducts();

  it("uses only slugs that exist in the catalog", () => {
    const slugs = products.map((product) => product.slug);
    for (const slide of heroSlides) {
      expect(slide.productSlugs.length).toBeGreaterThan(0);
      for (const slug of slide.productSlugs) expect(slugs).toContain(slug);
    }
  });

  it("shows real product photos and links the button to the product", () => {
    render(<HeroSlider products={products} />);
    const [firstSlide] = screen.getAllByTestId("hero-slide");
    const featured = products.find(
      (product) => product.slug === heroSlides[0].productSlugs[0],
    );
    const mainPhoto = within(firstSlide).getByAltText(
      featured!.images[0].alt,
    ) as HTMLImageElement;
    expect(mainPhoto.getAttribute("src")).toBe(featured!.images[0].src);
    expect(
      within(firstSlide)
        .getByRole("link", { name: heroSlides[0].cta })
        .getAttribute("href"),
    ).toBe(`/products/${featured!.slug}`);
  });

  it("renders a single h1 and moves to the next slide", () => {
    render(<HeroSlider products={products} />);
    expect(
      screen.getAllByRole("heading", { level: 1, hidden: true }),
    ).toHaveLength(1);

    const slides = screen.getAllByTestId("hero-slide");
    expect(slides).toHaveLength(heroSlides.length);
    expect(slides[0].getAttribute("aria-hidden")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Slide sau" }));
    expect(slides[1].getAttribute("aria-hidden")).toBe("false");
    expect(slides[0].getAttribute("aria-hidden")).toBe("true");
  });
});

describe("home sections with product photos", async () => {
  const products = await getProducts();

  it("shows a real photo on every category card", () => {
    const { container } = render(<Categories products={products} />);
    const photos = container.querySelectorAll("img");
    expect(photos).toHaveLength(categories.length);
    photos.forEach((photo) =>
      expect(photo.getAttribute("src")).toMatch(/^\/images\/products\//),
    );
  });

  it("shows the combo discount from one constant", () => {
    render(<Promo products={products} />);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      `Giảm ${COMBO_DISCOUNT_PERCENT}% khi mua trọn bộ chăm da`,
    );
  });

  it("shows every combo product in the offer banner, linked to its page", () => {
    render(<Promo products={products} />);
    for (const slug of skinCareComboSlugs) {
      const product = products.find((p) => p.slug === slug)!;
      expect(
        screen.getByRole("link", { name: product.name }).getAttribute("href"),
      ).toBe(`/products/${slug}`);
    }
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

    fireEvent.click(screen.getByRole("button", { name: "Đánh giá sau" }));
    expect(figures[2].getAttribute("aria-hidden")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Đánh giá trước" }));
    fireEvent.click(screen.getByRole("button", { name: "Đánh giá trước" }));
    expect(figures[0].getAttribute("aria-hidden")).toBe("false");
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
