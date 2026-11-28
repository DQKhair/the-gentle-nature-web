import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";

describe("robots and sitemap", () => {
  it("allows crawling and points to the sitemap", () => {
    const result = robots();
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(result.rules).toMatchObject({ allow: "/" });
  });

  it("lists the home page", () => {
    const [home] = sitemap();
    expect(home.url.startsWith("http")).toBe(true);
  });
});
