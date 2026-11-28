import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getProductBySlug, getProducts } from "./api/products";
import {
  categories,
  discountPercent,
  filterProducts,
  formatPrice,
  getCategory,
  getCategoryCover,
  getRelatedProducts,
  pickProductsBySlug,
  productHref,
} from "./products";

describe("product catalog (src/data/products.json)", async () => {
  const products = await getProducts();

  it("has unique ids and slugs", () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("has at least one product in every category", () => {
    for (const category of categories)
      expect(filterProducts(products, category.id).length).toBeGreaterThan(0);
  });

  it("has a positive price and a description for every product", () => {
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0);
      expect(product.summary.length).toBeGreaterThan(20);
      expect(product.description.length).toBeGreaterThan(
        product.summary.length,
      );
    }
  });

  it("has local images that exist in public/ for every product", () => {
    for (const product of products) {
      expect(product.images.length).toBeGreaterThan(0);
      for (const image of product.images) {
        expect(image.src.startsWith("/images/products/")).toBe(true);
        expect(image.alt.length).toBeGreaterThan(0);
        expect(existsSync(join(process.cwd(), "public", image.src))).toBe(true);
      }
    }
  });

  it("finds a product by slug and returns null for an unknown slug", async () => {
    const [first] = products;
    expect((await getProductBySlug(first.slug))?.id).toBe(first.id);
    expect(await getProductBySlug("khong-ton-tai")).toBeNull();
  });
});

describe("helpers", async () => {
  const products = await getProducts();

  it("returns every product for the 'all' filter and only matches for a category", () => {
    expect(filterProducts(products, "all")).toHaveLength(products.length);
    expect(
      filterProducts(products, "sunscreen").every(
        (p) => p.category === "sunscreen",
      ),
    ).toBe(true);
  });

  it("formats prices in Vietnamese dong", () => {
    const text = formatPrice(189000);
    expect(text).toContain("189.000");
    expect(text).toContain("₫");
  });

  it("finds a category by id", () => {
    expect(getCategory("shampoo").name).toBe("Dầu gội");
  });

  it("builds product URLs from the slug", () => {
    expect(productHref({ slug: "abc" })).toBe("/products/abc");
  });

  it("returns related products without the current one, same category first", () => {
    const base = { ...products[0], id: "x", slug: "x" };
    const list = [
      base,
      { ...base, id: "a", category: "acne" as const },
      { ...base, id: "b" },
      { ...base, id: "c" },
    ];
    const related = getRelatedProducts(list, base, 2);
    expect(related.map((p) => p.id)).toEqual(["b", "c"]);
  });

  it("picks products in the order of the slugs and skips unknown ones", () => {
    const [a, b] = products;
    expect(
      pickProductsBySlug(products, [b.slug, "unknown", a.slug]).map(
        (p) => p.id,
      ),
    ).toEqual([b.id, a.id]);
  });

  it("uses the first product of a category as its cover", () => {
    const cover = getCategoryCover(products, "sunscreen");
    expect(cover?.category).toBe("sunscreen");
    expect(getCategoryCover([], "sunscreen")).toBeUndefined();
  });

  it("calculates the discount only when there is an old price", () => {
    expect(discountPercent({ price: 75, oldPrice: 100 })).toBe(25);
    expect(discountPercent({ price: 75 })).toBe(0);
  });
});
