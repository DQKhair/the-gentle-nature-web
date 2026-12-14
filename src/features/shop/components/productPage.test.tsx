import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getProducts } from "../api/products";
import { ConsultProvider } from "@/features/consult/components/ConsultContext";
import { formatPrice, hasVariants } from "../products";
import { FREE_SHIPPING_TEXT, FREE_SHIPPING_THRESHOLD } from "../shipping";
import { FavoritesProvider } from "./FavoritesContext";
import { Header } from "./Header";
import { ProductDetails } from "./ProductDetails";
import { ProductGallery } from "./ProductGallery";
import { ProductInfo } from "./ProductInfo";

afterEach(cleanup);

describe("product detail page", async () => {
  const products = await getProducts();
  const [product] = products;

  const renderInfo = () =>
    render(
      <FavoritesProvider>
        <ConsultProvider>
          <Header />
          <ProductInfo product={product} />
        </ConsultProvider>
      </FavoritesProvider>,
    );

  it("shows a single h1 with the product name and price", () => {
    const { container } = renderInfo();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      product.name,
    );
    expect(container.textContent).toContain(formatPrice(product.price));
  });

  it("shows the consult button instead of buy buttons", () => {
    renderInfo();
    expect(screen.getByRole("button", { name: "Cần tư vấn" })).toBeTruthy();
  });

  it("has no cart or buy buttons", () => {
    renderInfo();
    expect(screen.queryByRole("button", { name: "Mua ngay" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Thêm vào giỏ" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Tăng số lượng" })).toBeNull();
  });

  it("toggles the product in the favorites collection", () => {
    renderInfo();
    const save = screen.getByRole("button", {
      name: `Lưu ${product.name} vào yêu thích`,
    });
    expect(save.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(save);
    expect(screen.getByTestId("favorites-count").textContent).toBe("1");
    expect(
      screen
        .getByRole("button", { name: `Bỏ ${product.name} khỏi yêu thích` })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    fireEvent.click(
      screen.getByRole("button", { name: `Bỏ ${product.name} khỏi yêu thích` }),
    );
    expect(screen.getByTestId("favorites-count").textContent).toBe("0");
  });
  it("shows the nationwide free-shipping promise", () => {
    const { container } = renderInfo();
    expect(container.textContent).toContain(FREE_SHIPPING_TEXT);
    expect(FREE_SHIPPING_TEXT).toContain("toàn quốc");
    expect(FREE_SHIPPING_TEXT).toContain(formatPrice(FREE_SHIPPING_THRESHOLD));
  });

  it("has no variant picker for a product with one version", () => {
    renderInfo();
    expect(screen.queryByRole("group", { name: "Chọn loại" })).toBeNull();
  });

  it("lets the visitor pick a variant", () => {
    const withVariants = products.find(hasVariants)!;
    const [first, second] = withVariants.variants;
    render(
      <FavoritesProvider>
        <ConsultProvider>
          <Header />
          <ProductInfo product={withVariants} />
        </ConsultProvider>
      </FavoritesProvider>,
    );
    const picker = screen.getByRole("group", { name: "Chọn loại" });
    const radio = (label: string) =>
      within(picker).getByRole("radio", { name: label }) as HTMLInputElement;
    expect(radio(first.label).checked).toBe(true);

    fireEvent.click(radio(second.label));
    expect(radio(second.label).checked).toBe(true);
    expect(radio(first.label).checked).toBe(false);
  });
  it("keeps the picked variant when saving to favorites and lets the visitor change it there", () => {
    const withVariants = products.find(hasVariants)!;
    const [first, second] = withVariants.variants;
    render(
      <FavoritesProvider>
        <ConsultProvider>
          <Header />
          <ProductInfo product={withVariants} />
        </ConsultProvider>
      </FavoritesProvider>,
    );
    const page = screen.getByRole("group", { name: "Chọn loại" });
    fireEvent.click(within(page).getByRole("radio", { name: second.label }));
    fireEvent.click(
      screen.getByRole("button", {
        name: `Lưu ${withVariants.name} vào yêu thích`,
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: /Yêu thích/ }));
    const dialog = screen.getByRole("dialog", { name: "Bộ sưu tập yêu thích" });
    const radio = (label: string) =>
      within(dialog).getByRole("radio", { name: label }) as HTMLInputElement;
    expect(radio(second.label).checked).toBe(true);

    fireEvent.click(radio(first.label));
    expect(radio(first.label).checked).toBe(true);
  });
  it("leaves out detail sections that have no data", () => {
    const withoutUsage = { ...product, usage: [], cautions: [] };
    render(<ProductDetails product={withoutUsage} />);
    expect(screen.getByRole("button", { name: /Mô tả sản phẩm/ })).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: /Hướng dẫn sử dụng/ }),
    ).toBeNull();
    expect(screen.queryByRole("button", { name: /Lưu ý/ })).toBeNull();
  });

  it("opens an accordion section on click", () => {
    render(<ProductDetails product={product} />);
    const trigger = screen.getByRole("button", { name: /Thành phần/ });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(product.ingredients[0])).toBeTruthy();
  });
});

describe("product gallery", async () => {
  const products = await getProducts();
  const product = products.find((p) => p.images.length > 2) ?? products[0];

  const current = () =>
    screen.getByRole("group", { name: new RegExp(`^Ảnh ${product.name}`) });

  it("shows the first photo with its alt text and one thumbnail per image", () => {
    render(<ProductGallery product={product} />);
    expect(within(current()).getByAltText(product.images[0].alt)).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /^Xem ảnh/ })).toHaveLength(
      product.images.length,
    );
  });

  it("changes photo with the arrows, the thumbnails and the keyboard, wrapping at the ends", () => {
    render(<ProductGallery product={product} />);
    fireEvent.click(screen.getByRole("button", { name: "Ảnh sau" }));
    expect(current().getAttribute("aria-label")).toContain(
      `2 trên ${product.images.length}`,
    );

    fireEvent.click(screen.getByRole("button", { name: "Xem ảnh 3" }));
    expect(
      screen
        .getByRole("button", { name: "Xem ảnh 3" })
        .getAttribute("aria-current"),
    ).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Xem ảnh 1" }));
    fireEvent.keyDown(current(), { key: "ArrowLeft" });
    expect(current().getAttribute("aria-label")).toContain(
      `${product.images.length} trên ${product.images.length}`,
    );
  });

  it("falls back to the illustration when a product has no images", () => {
    render(<ProductGallery product={{ ...product, images: [] }} />);
    expect(screen.queryByRole("button", { name: "Ảnh sau" })).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });
});
