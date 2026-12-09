import { ProductThumbnail } from "@/features/shop/components/ProductThumbnail";
import { VariantPicker } from "@/features/shop/components/VariantPicker";
import {
  formatPrice,
  hasVariants,
  type ProductVariant,
} from "@/features/shop/products";
import type { ConsultSelection } from "./ConsultContext";

type Props = ConsultSelection & {
  onVariantChange: (variant: ProductVariant) => void;
};

/** One product of the consult form. Products with variants let the visitor pick the variant right here. */
export function ConsultProductItem({
  product,
  variant,
  onVariantChange,
}: Props) {
  return (
    <li>
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
          <ProductThumbnail product={product} sizes="56px" />
        </div>
        <div className="min-w-0 text-sm">
          <p className="line-clamp-2 font-semibold text-ink">{product.name}</p>
          <p className="text-muted">{formatPrice(product.price)}</p>
        </div>
      </div>
      {hasVariants(product) && variant && (
        <VariantPicker
          productId={`${product.id}-consult`}
          variants={product.variants}
          selectedId={variant.id}
          onChange={onVariantChange}
          className="mt-3"
        />
      )}
    </li>
  );
}
