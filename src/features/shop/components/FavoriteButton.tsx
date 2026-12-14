"use client";

import { motion } from "motion/react";
import { SPRING_SNAPPY } from "../motion";
import type { Product, ProductVariant } from "../products";
import { useFavorites } from "./FavoritesContext";

const HEART_PATH =
  "M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z";

type Props = {
  product: Product;
  /** Variant picked on the page. Without it, the first variant is saved. */
  variant?: ProductVariant;
  className?: string;
};

/** Heart toggle that saves or removes a product from the favorites collection. */
export function FavoriteButton({ product, variant, className = "" }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isSaved = isFavorite(product);

  return (
    <motion.button
      type="button"
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Bỏ ${product.name} khỏi yêu thích`
          : `Lưu ${product.name} vào yêu thích`
      }
      onClick={() => toggleFavorite(product, variant)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.88 }}
      transition={SPRING_SNAPPY}
      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-5 w-5 stroke-current stroke-2 transition-colors ${
          isSaved ? "fill-rose-500 stroke-rose-500" : "fill-none"
        }`}
      >
        <path d={HEART_PATH} strokeLinejoin="round" />
      </svg>
    </motion.button>
  );
}
