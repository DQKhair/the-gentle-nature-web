import { describe, expect, it } from "vitest";
import { fixtureProducts } from "@/test/fixtures";
import { buildProductJsonLd, buildStoreJsonLd, serializeJsonLd } from "./seo";

describe("structured data", async () => {
  const products = fixtureProducts;
  const store = buildStoreJsonLd(products)["@graph"];

  it("includes organization, website and item list with absolute urls", () => {
    expect(store.map((node) => node["@type"])).toEqual([
      "Organization",
      "WebSite",
      "ItemList",
    ]);
    const list = store[2] as { itemListElement: { url: string }[] };
    expect(list.itemListElement).toHaveLength(products.length);
    expect(
      list.itemListElement.every((item) => item.url.includes("/products/")),
    ).toBe(true);
  });

  it("describes a product with a VND offer and a breadcrumb", () => {
    const [product] = products;
    const [schema, breadcrumb] = buildProductJsonLd(product)[
      "@graph"
    ] as unknown as [
      {
        offers: { price: number; priceCurrency: string };
        aggregateRating?: unknown;
      },
      { itemListElement: unknown[] },
    ];
    expect(schema.offers).toMatchObject({
      price: product.price,
      priceCurrency: "VND",
    });
    expect((schema as unknown as { image: string[] }).image[0]).toMatch(
      /^https?:\/\/.+\/images\/products\//,
    );
    expect(schema.aggregateRating).toBeUndefined();
    expect(breadcrumb.itemListElement).toHaveLength(3);
  });

  it("escapes < so JSON cannot close the script tag", () => {
    const output = serializeJsonLd({ name: "</script><b>" });
    expect(output).not.toContain("<");
    expect(JSON.parse(output).name).toBe("</script><b>");
  });
});
