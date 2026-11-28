import { describe, expect, it } from "vitest";
import { categories, filterProducts, formatPrice, getCategory, products } from "./products";

describe("product data", () => {
  it("has unique product ids", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("links every product to an existing category", () => {
    const known = categories.map((c) => c.id);
    for (const product of products) expect(known).toContain(product.category);
  });

  it("has at least one product in every category", () => {
    for (const category of categories) {
      expect(filterProducts(category.id).length).toBeGreaterThan(0);
    }
  });

  it("uses an old price higher than the current price", () => {
    for (const product of products) {
      if (product.oldPrice) expect(product.oldPrice).toBeGreaterThan(product.price);
    }
  });

  it("keeps ratings between 0 and 5", () => {
    for (const product of products) {
      expect(product.rating).toBeGreaterThanOrEqual(0);
      expect(product.rating).toBeLessThanOrEqual(5);
    }
  });
});

describe("helpers", () => {
  it("returns every product for the 'all' filter", () => {
    expect(filterProducts("all")).toHaveLength(products.length);
  });

  it("returns only matching products for a category", () => {
    const result = filterProducts("sunscreen");
    expect(result.every((p) => p.category === "sunscreen")).toBe(true);
  });

  it("formats prices in Vietnamese dong", () => {
    const text = formatPrice(189000);
    expect(text).toContain("189.000");
    expect(text).toContain("₫");
  });

  it("finds a category by id", () => {
    expect(getCategory("shampoo").name).toBe("Dầu gội");
  });
});
