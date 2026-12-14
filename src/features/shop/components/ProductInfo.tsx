"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { SPRING_SNAPPY } from "../motion";
import {
  discountPercent,
  formatPrice,
  getCategory,
  type Product,
  type ProductVariant,
} from "../products";
import { FREE_SHIPPING_TEXT } from "../shipping";
import { ConsultButton } from "@/features/consult/components/ConsultButton";
import { FavoriteButton } from "./FavoriteButton";
import { useFavorites } from "./FavoritesContext";
import { VariantPicker } from "./VariantPicker";

export function ProductInfo({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const [variant, setVariant] = useState<ProductVariant | undefined>(
    product.variants[0],
  );
  const { isFavorite, changeFavoriteVariant } = useFavorites();
  const actionsRef = useRef<HTMLDivElement>(null);
  const actionsVisible = useInView(actionsRef, { initial: true });

  const handleVariantChange = (next: ProductVariant) => {
    setVariant(next);
    if (isFavorite(product)) changeFavoriteVariant(product, next);
  };

  const discount = discountPercent(product);
  const highlights = [
    FREE_SHIPPING_TEXT,
    product.suitableFor && `Phù hợp: ${product.suitableFor}`,
    product.origin && `Xuất xứ: ${product.origin}`,
  ].filter((text): text is string => Boolean(text));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-cream px-3 py-1 font-semibold text-brand">
          {category.name}
        </span>
        {product.badge && (
          <span className="rounded-full bg-sun px-3 py-1 font-bold text-ink">
            {product.badge}
          </span>
        )}
      </div>

      <h1 className="font-display mt-4 text-3xl leading-tight font-semibold text-ink md:text-4xl">
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">{product.size}</span>
        <span aria-hidden="true" className="text-ink/20">
          |
        </span>
        <span
          className={
            product.inStock
              ? "font-semibold text-brand"
              : "font-semibold text-brand-blue"
          }
        >
          {product.inStock ? "Còn hàng" : "Tạm hết hàng"}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-3">
        <span className="text-3xl font-bold text-ink">
          {formatPrice(product.price)}
        </span>
        {product.oldPrice && (
          <>
            <s className="text-muted">{formatPrice(product.oldPrice)}</s>
            <span className="rounded-full bg-sun/30 px-2.5 py-0.5 text-xs font-bold text-ink">
              -{discount}%
            </span>
          </>
        )}
      </div>

      <p className="mt-5 leading-relaxed text-muted">{product.summary}</p>

      {variant && (
        <VariantPicker
          productId={product.id}
          variants={product.variants}
          selectedId={variant.id}
          onChange={handleVariantChange}
        />
      )}

      <div ref={actionsRef} className="mt-7 flex flex-wrap items-center gap-3">
        <ConsultButton
          selections={[{ product, variant }]}
          className="min-w-44 flex-1 px-6 py-3"
        />
        <FavoriteButton product={product} variant={variant} />
      </div>

      <ul className="mt-7 grid gap-2 text-sm text-muted">
        {highlights.map((text) => (
          <li key={text} className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white"
            >
              ✓
            </span>
            {text}
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {!actionsVisible && (
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={SPRING_SNAPPY}
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-black/5 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden"
          >
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs text-muted">{product.name}</div>
              <div className="font-bold text-ink">
                {formatPrice(product.price)}
              </div>
            </div>
            <ConsultButton
              selections={[{ product, variant }]}
              className="px-6 py-3"
            />
            <FavoriteButton product={product} variant={variant} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
