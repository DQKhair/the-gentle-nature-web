import type { Product } from "./products";

export const SHARE_IMAGE_WIDTH = 1200;
export const SHARE_IMAGE_HEIGHT = 630;
const SHARE_IMAGE_FILE = "share.jpg";

/** Path of the share image stored in the same folder as the product's main photo. */
export const getShareImagePath = (mainImageSrc: string) =>
  `${mainImageSrc.slice(0, mainImageSrc.lastIndexOf("/") + 1)}${SHARE_IMAGE_FILE}`;

/** Open Graph image of a product page, or undefined when the product has no photo. */
export function getShareImage(
  product: Pick<Product, "name" | "size" | "images">,
) {
  const [primary] = product.images;
  if (!primary) return undefined;
  return {
    url: getShareImagePath(primary.src),
    width: SHARE_IMAGE_WIDTH,
    height: SHARE_IMAGE_HEIGHT,
    alt: `Ảnh sản phẩm ${product.name}, ${product.size}`,
  };
}
