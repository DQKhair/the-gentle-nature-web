import { describe, expect, it } from "vitest";
import { getProducts } from "./api/products";
import { addToCartItems, getCartItemName, getCartLineId } from "./cart";
import { hasVariants } from "./products";

describe("cart lines", async () => {
  const products = await getProducts();
  const simple = products.find((product) => !hasVariants(product))!;
  const withVariants = products.find(hasVariants)!;
  const [first, second] = withVariants.variants;

  it("merges the same product without variants into one line", () => {
    const items = addToCartItems(addToCartItems([], simple, 1), simple, 2);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ lineId: simple.id, quantity: 3 });
  });

  it("keeps each variant on its own line", () => {
    let items = addToCartItems([], withVariants, 1, first);
    items = addToCartItems(items, withVariants, 2, second);
    items = addToCartItems(items, withVariants, 1, first);
    expect(items.map((item) => [item.lineId, item.quantity])).toEqual([
      [getCartLineId(withVariants, first), 2],
      [getCartLineId(withVariants, second), 2],
    ]);
  });

  it("names a line with its variant label", () => {
    expect(getCartItemName(withVariants, first)).toBe(
      `${withVariants.name} (${first.label})`,
    );
    expect(getCartItemName(simple)).toBe(simple.name);
  });
});
