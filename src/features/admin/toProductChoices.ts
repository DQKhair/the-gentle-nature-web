import type { AdminProduct } from "./types";

/** Products a chat answer may recommend: the ones on the storefront, by name. */
export const toProductChoices = (products: AdminProduct[]) =>
  products
    .filter((product) => !product.deletedAt)
    .map(({ slug, name }) => ({ slug, name }));
