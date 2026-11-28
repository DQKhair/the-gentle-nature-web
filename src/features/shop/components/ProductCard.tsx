"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "../motion";
import {
  formatPrice,
  getCategory,
  hasVariants,
  productHref,
  type Product,
  type ProductVariant,
} from "../products";
import { tint } from "../theme";
import { ProductThumbnail } from "./ProductThumbnail";
import { buttonClass } from "./Button";
import { TiltCard } from "./TiltCard";
import { VariantDialog } from "./VariantDialog";

const ADDED_FEEDBACK_MS = 900;
/** Two columns on phones and tablets, four on desktop (max container 1152px). */
const CARD_IMAGE_SIZES =
  "(min-width: 1152px) 250px, (min-width: 1024px) 22vw, 46vw";

type Props = {
  product: Product;
  index: number;
  onAdd: (
    product: Product,
    quantity?: number,
    variant?: ProductVariant,
  ) => void;
};

export function ProductCard({ product, index, onAdd }: Props) {
  const category = getCategory(product.category);
  const [justAdded, setJustAdded] = useState(false);
  const [isChoosingVariant, setIsChoosingVariant] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const addToCart = (variant?: ProductVariant) => {
    onAdd(product, 1, variant);
    setJustAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setJustAdded(false),
      ADDED_FEEDBACK_MS,
    );
  };

  const handleAddClick = () => {
    if (hasVariants(product)) setIsChoosingVariant(true);
    else addToCart();
  };

  const closeVariantDialog = () => setIsChoosingVariant(false);

  const handleVariantConfirm = (variant: ProductVariant) => {
    closeVariantDialog();
    addToCart(variant);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: EASE_OUT_EXPO,
      }}
      className="h-full"
    >
      <TiltCard
        glowColor={tint(category.color)}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-2xl"
      >
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-sun px-3 py-1 text-[11px] font-bold text-ink shadow-xs">
            {product.badge}
          </span>
        )}
        <Link
          href={productHref(product)}
          aria-label={`Xem chi tiết ${product.name}`}
          className="relative block aspect-square overflow-hidden rounded-2xl"
        >
          <ProductThumbnail
            product={product}
            sizes={CARD_IMAGE_SIZES}
            imageClassName="transition duration-500 ease-out group-hover:scale-105"
          />
        </Link>
        <div className="mt-4 text-xs text-muted">
          {category.name} · {product.size}
        </div>
        <h3 className="mt-1 min-h-10 text-sm leading-snug font-semibold text-ink">
          <Link
            href={productHref(product)}
            className="transition-colors hover:text-brand"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-bold text-ink">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <s className="text-xs text-muted">
              {formatPrice(product.oldPrice)}
            </s>
          )}
        </div>
        <div className="mt-auto pt-4">
          <motion.button
            type="button"
            aria-label="Thêm vào giỏ"
            aria-haspopup={hasVariants(product) ? "dialog" : undefined}
            onClick={handleAddClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className={buttonClass(
              "dark",
              "flex w-full cursor-pointer items-center justify-center py-2.5",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  ✓ Đã thêm
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  Thêm vào giỏ
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </TiltCard>
      <AnimatePresence>
        {isChoosingVariant && (
          <VariantDialog
            product={product}
            onConfirm={handleVariantConfirm}
            onClose={closeVariantDialog}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
}
