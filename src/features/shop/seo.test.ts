import { describe, expect, it } from "vitest";
import { products } from "./products";
import { buildStoreJsonLd, serializeJsonLd } from "./seo";

describe("structured data", () => {
  const graph = buildStoreJsonLd()["@graph"];
  const list = graph.find((node) => node["@type"] === "ItemList");

  it("includes organization, website and item list", () => {
    expect(graph.map((n) => n["@type"])).toEqual(["Organization", "WebSite", "ItemList"]);
  });

  it("gives the organization an absolute logo url", () => {
    const org = graph.find((node) => node["@type"] === "Organization") as { logo: string };
    expect(org.logo.startsWith("http")).toBe(true);
    expect(org.logo.endsWith("/icon.png")).toBe(true);
  });

  it("lists every product with a price in VND", () => {
    const items = (list as { itemListElement: { item: { offers: { priceCurrency: string } } }[] })
      .itemListElement;
    expect(items).toHaveLength(products.length);
    expect(items.every((i) => i.item.offers.priceCurrency === "VND")).toBe(true);
  });

  it("escapes < so JSON cannot close the script tag", () => {
    const output = serializeJsonLd({ name: "</script><b>" });
    expect(output).not.toContain("<");
    expect(JSON.parse(output).name).toBe("</script><b>");
  });
});
