import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getProducts } from "./api/products";
import { getShareImage, getShareImagePath } from "./shareImage";

const MAX_SHARE_IMAGE_BYTES = 400 * 1024;

describe("share image", async () => {
  const products = await getProducts();

  it("sits next to the main photo", () => {
    expect(getShareImagePath("/images/products/slug/main.png")).toBe(
      "/images/products/slug/share.jpg",
    );
  });

  it("is undefined for a product without photos", () => {
    expect(
      getShareImage({ name: "A", size: "1 lít", images: [] }),
    ).toBeUndefined();
  });

  it("exists for every product and stays light (run npm run images:share when missing)", () => {
    for (const product of products) {
      const image = getShareImage(product)!;
      const file = join(process.cwd(), "public", image.url);
      expect(existsSync(file), image.url).toBe(true);
      expect(statSync(file).size, image.url).toBeLessThan(
        MAX_SHARE_IMAGE_BYTES,
      );
    }
  });
});
