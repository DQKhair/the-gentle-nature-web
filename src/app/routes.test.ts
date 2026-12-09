import { describe, expect, it } from "vitest";
import { getProducts } from "@/features/shop/api/products";
import { GET as getOne } from "./api/products/[slug]/route";
import { GET as getAll } from "./api/products/route";
import robots from "./robots";
import sitemap from "./sitemap";

describe("robots and sitemap", () => {
  it("allows crawling and points to the sitemap", () => {
    const result = robots();
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(result.rules).toMatchObject({ allow: "/" });
  });

  it("lists the home page, the privacy policy and every product page", async () => {
    const entries = await sitemap();
    const products = await getProducts();
    expect(entries).toHaveLength(products.length + 2);
    expect(entries[1].url).toContain("/privacy-policy");
    expect(
      entries.slice(2).every((entry) => entry.url.includes("/products/")),
    ).toBe(true);
  });
});

describe("product API route handlers", () => {
  const context = (slug: string) => ({ params: Promise.resolve({ slug }) });

  it("GET /api/products returns the catalog", async () => {
    const body = await (await getAll()).json();
    expect(body.products).toHaveLength((await getProducts()).length);
  });

  it("GET /api/products/:slug returns one product or 404", async () => {
    const [first] = await getProducts();
    const ok = await getOne(new Request("http://test"), context(first.slug));
    expect((await ok.json()).product.id).toBe(first.id);

    const missing = await getOne(
      new Request("http://test"),
      context("khong-co"),
    );
    expect(missing.status).toBe(404);
  });
});
