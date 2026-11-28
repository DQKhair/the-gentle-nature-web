import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getProducts } from "../api/products";
import { getCartItemName } from "../cart";
import { formatPrice, hasVariants } from "../products";
import { FREE_SHIPPING_TEXT, FREE_SHIPPING_THRESHOLD } from "../shipping";
import { CartProvider } from "./CartContext";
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
      <CartProvider>
        <Header />
        <ProductInfo product={product} />
      </CartProvider>,
    );

  it("shows a single h1 with the product name and price", () => {
    const { container } = renderInfo();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      product.name,
    );
    expect(container.textContent).toContain(formatPrice(product.price));
  });

  it("adds the chosen quantity to the cart and limits the stepper", () => {
    renderInfo();
    const decrease = screen.getByRole("button", {
      name: "Giảm số lượng",
    }) as HTMLButtonElement;
    expect(decrease.disabled).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Tăng số lượng" }));
    fireEvent.click(screen.getByRole("button", { name: "Tăng số lượng" }));
    expect(screen.getByLabelText("Số lượng").textContent).toBe("3");

    fireEvent.click(screen.getAllByRole("button", { name: "Thêm vào giỏ" })[0]);
    expect(screen.getByTestId("cart-count").textContent).toBe("3");
  });

  it("opens the cart when buying now", () => {
    renderInfo();
    fireEvent.click(screen.getByRole("button", { name: "Mua ngay" }));
    expect(screen.getByRole("dialog", { name: "Giỏ hàng" })).toBeTruthy();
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

  it("adds the chosen variant as its own cart line", () => {
    const withVariants = products.find(hasVariants)!;
    const [first, second] = withVariants.variants;
    render(
      <CartProvider>
        <Header />
        <ProductInfo product={withVariants} />
      </CartProvider>,
    );
    const picker = screen.getByRole("group", { name: "Chọn loại" });
    const firstRadio = within(picker).getByRole("radio", {
      name: first.label,
    }) as HTMLInputElement;
    expect(firstRadio.checked).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Mua ngay" }));
    fireEvent.click(within(picker).getByRole("radio", { name: second.label }));
    fireEvent.click(screen.getByRole("button", { name: "Mua ngay" }));

    const dialog = screen.getByRole("dialog", { name: "Giỏ hàng" });
    expect(within(dialog).getAllByRole("listitem")).toHaveLength(2);
    expect(dialog.textContent).toContain(first.label);
    expect(dialog.textContent).toContain(second.label);
    expect(
      within(dialog).getByRole("button", {
        name: `Xóa ${getCartItemName(withVariants, second)}`,
      }),
    ).toBeTruthy();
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
