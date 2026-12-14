import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fixtureProducts } from "@/test/fixtures";
import { getProductBySlug, getProducts } from "./api/products";
import {
  discountPercent,
  filterProducts,
  formatPrice,
  getCategory,
  getCategoryCover,
  getRelatedProducts,
  pickProductsBySlug,
  productHref,
} from "./products";

describe("product API module", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("API_URL", "http://api.test/");
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("reads the catalog from the API with a cache tag", async () => {
    fetchMock.mockResolvedValue(Response.json({ products: fixtureProducts }));
    expect(await getProducts()).toHaveLength(fixtureProducts.length);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://api.test/api/products");
    expect(init.next.tags).toEqual(["products"]);
  });

  it("returns null for an unknown slug and throws on other errors", async () => {
    fetchMock.mockResolvedValueOnce(
      Response.json({ message: "Không tìm thấy" }, { status: 404 }),
    );
    expect(await getProductBySlug("khong-co")).toBeNull();

    fetchMock.mockResolvedValueOnce(Response.json({}, { status: 500 }));
    await expect(getProductBySlug("abc")).rejects.toThrow();
  });

  it("escapes the slug in the URL", async () => {
    fetchMock.mockResolvedValue(Response.json({ product: fixtureProducts[0] }));
    await getProductBySlug("a/b");
    expect(fetchMock.mock.calls[0][0]).toBe("http://api.test/api/products/a%2Fb");
  });
});

describe("helpers", () => {
  const products = fixtureProducts;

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
