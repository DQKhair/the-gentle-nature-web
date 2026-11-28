import Image from "next/image";
import { getCategory, getPrimaryImage, PRODUCT_IMAGE_QUALITY, type Product } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";

type Props = {
  product: Product;
  /** Rendered width at each breakpoint, passed to next/image so phones get small files. */
  sizes: string;
  className?: string;
  imageClassName?: string;
};

/**
 * Square product photo that fills its parent. Falls back to the category illustration
 * when a product has no image yet. The parent must be positioned and sized.
 */
export function ProductThumbnail({
  product,
  sizes,
  className = "",
  imageClassName = "",
}: Props) {
  const image = getPrimaryImage(product);
  const category = getCategory(product.category);

  if (!image) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center ${className}`}
        style={{ background: tint(category.color) }}
      >
        <Bottle
          shape={category.shape}
          color={category.color}
          className={`h-4/5 ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full bg-cream ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        quality={PRODUCT_IMAGE_QUALITY}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
