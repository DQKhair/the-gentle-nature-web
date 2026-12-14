import { describe, expect, it, vi } from "vitest";
import { fixtureProducts } from "@/test/fixtures";
import robots from "./robots";
import sitemap from "./sitemap";

vi.mock("@/features/shop/api/products", () => ({
  getProducts: async () => fixtureProducts,
}));

describe("robots and sitemap", () => {
  it("allows crawling, keeps the admin out and points to the sitemap", () => {
    const result = robots();
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(result.rules).toMatchObject({ allow: "/", disallow: "/admin" });
  });

  it("lists the home page, the privacy policy and every product page", async () => {
    const entries = await sitemap();
    expect(entries).toHaveLength(fixtureProducts.length + 2);
    expect(entries[1].url).toContain("/privacy-policy");
    expect(
      entries.slice(2).every((entry) => entry.url.includes("/products/")),
    ).toBe(true);
  });
});
