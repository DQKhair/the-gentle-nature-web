import type { Product, ProductVariant } from "./products";

export type CartItem = {
  /** Identifies the cart line: the same product in two variants makes two lines. */
  lineId: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
};

export const getCartLineId = (product: Product, variant?: ProductVariant) =>
  variant ? `${product.id}:${variant.id}` : product.id;

/** "Product name (Variant)" for toasts and labels, or just the name without a variant. */
export const getCartItemName = (product: Product, variant?: ProductVariant) =>
  variant ? `${product.name} (${variant.label})` : product.name;

/** Adds the quantity to an existing line, or appends a new line. */
export function addToCartItems(
  items: CartItem[],
  product: Product,
  quantity: number,
  variant?: ProductVariant,
): CartItem[] {
  const lineId = getCartLineId(product, variant);
  if (!items.some((item) => item.lineId === lineId))
    return [...items, { lineId, product, variant, quantity }];
  return items.map((item) =>
    item.lineId === lineId
      ? { ...item, quantity: item.quantity + quantity }
      : item,
  );
}
