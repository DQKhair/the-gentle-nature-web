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
import { ConsultProvider } from "@/features/consult/components/ConsultContext";
import { siteConfig, getZaloUrl } from "@/lib/site";
import {
  heroSlides,
  navLinks,
  reviews,
  skinCareComboSlugs,
  trustItems,
  type Review,
} from "../content";
import { categories, filterProducts } from "../products";
import { Categories } from "./Categories";
import { FavoritesProvider } from "./FavoritesContext";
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
        <FavoritesProvider>
          <ConsultProvider>
            <Header />
            <ProductGrid products={products} />
          </ConsultProvider>
        </FavoritesProvider>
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

  it("gives every card a consult button and no cart button", () => {
    renderShop();
    for (const card of screen.getAllByRole("article")) {
      expect(
        within(card).getByRole("button", { name: "Cần tư vấn" }),
      ).toBeTruthy();
      expect(within(card).queryByRole("button", { name: /giỏ/i })).toBeNull();
    }
  });

  it("saves a product to favorites, updates the count and shows a toast", () => {
    renderShop();
    const [first] = screen.getAllByRole("article");
    fireEvent.click(
      within(first).getByRole("button", { name: /^Lưu .* vào yêu thích$/ }),
    );
    expect(screen.getByTestId("favorites-count").textContent).toBe("1");
    expect(screen.getByRole("status").textContent).toContain("Đã lưu");
  });

  it("lists saved products in the favorites drawer, removes them and closes", async () => {
    renderShop();
    const firstProduct = filterProducts(products, "all")[0];
    const [firstCard] = screen.getAllByRole("article");
    fireEvent.click(
      within(firstCard).getByRole("button", { name: /^Lưu .* vào yêu thích$/ }),
    );

    fireEvent.click(screen.getByRole("button", { name: /Yêu thích/ }));
    const dialog = screen.getByRole("dialog", {
      name: "Bộ sưu tập yêu thích",
    });
    expect(within(dialog).getByText(firstProduct.name)).toBeTruthy();
    expect(
      within(dialog).getByRole("button", { name: "Cần tư vấn" }),
    ).toBeTruthy();

    fireEvent.click(
      within(dialog).getByRole("button", {
        name: `Bỏ ${firstProduct.name} khỏi yêu thích`,
      }),
    );
    expect(screen.getByTestId("favorites-count").textContent).toBe("0");
    expect(within(dialog).getByText("Bạn chưa lưu sản phẩm nào")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Bộ sưu tập yêu thích" }),
      ).toBeNull(),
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

  it("offers a canvas bag with the combo and no percentage discount", () => {
    render(<Promo products={products} />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.textContent).toBe(
      "Tặng túi vải canvas khi mua trọn bộ chăm da",
    );
    expect(heading.textContent).not.toContain("%");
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
  const sampleReviews: Review[] = [
    {
      name: "Khách A",
      text: "Nội dung A",
      tag: "Dầu gội",
      sourceUrl: "https://www.facebook.com/a",
    },
    { name: "Khách B", text: "Nội dung B", tag: "Chống nắng" },
    { name: "Khách C", text: "Nội dung C", tag: "Kem mụn" },
  ];

  it("links to the original review when there is a source", () => {
    render(<Testimonials reviews={sampleReviews} />);
    const links = screen.getAllByRole("link", {
      name: /Xem đánh giá gốc/,
      hidden: true,
    });
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute("href")).toBe("https://www.facebook.com/a");
  });

  it("only holds quotes the customers wrote, without health claims", () => {
    const healthClaims = ["tiêu hoá", "tiêu hóa", "chữa", "điều trị"];
    for (const { text } of reviews)
      for (const claim of healthClaims)
        expect(text.toLowerCase()).not.toContain(claim);
  });

  it("shows the menu link only when there are real reviews", () => {
    const hasReviewsLink = navLinks.some(({ href }) => href === "/#reviews");
    expect(hasReviewsLink).toBe(reviews.length > 0);
  });

  it("switches active review when clicking pagination dots", () => {
    const { container } = render(<Testimonials reviews={sampleReviews} />);
    const figures = container.querySelectorAll("figure");
    expect(figures).toHaveLength(sampleReviews.length);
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

describe("trust strip", () => {
  it("makes no claim that needs a certificate", () => {
    const forbidden = [
      "thuần chay",
      "paraben",
      "da liễu",
      "kiểm nghiệm",
      "thử nghiệm",
    ];
    for (const item of trustItems)
      for (const word of forbidden)
        expect(item.toLowerCase()).not.toContain(word);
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
      <FavoritesProvider>
        <Header />
      </FavoritesProvider>,
    );
    expect(screen.getByRole("link", { name: /Tiệm Mộc Lành/ })).toBeTruthy();
  });

  it("shows the full logo with alt text in the footer", () => {
    render(<Footer />);
    expect(screen.getByAltText(/Logo Tiệm Mộc Lành/)).toBeTruthy();
  });

  it("links both Zalo accounts in the footer", () => {
    render(<Footer />);
    for (const { phone, label } of siteConfig.zaloContacts) {
      expect(
        screen.getByRole("link", { name: label }).getAttribute("href"),
      ).toBe(getZaloUrl(phone));
    }
  });

  it("links the support email in the footer", () => {
    render(<Footer />);
    expect(
      screen
        .getByRole("link", { name: siteConfig.supportEmail })
        .getAttribute("href"),
    ).toBe(`mailto:${siteConfig.supportEmail}`);
  });
});
