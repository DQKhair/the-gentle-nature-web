"use client";

import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SPRING_SNAPPY, SPRING_SOFT } from "../motion";
import { formatPrice, type Product, type ProductVariant } from "../products";
import { buttonClass } from "./Button";
import { ProductThumbnail } from "./ProductThumbnail";
import { VariantPicker } from "./VariantPicker";

type Props = {
  product: Product;
  onConfirm: (variant: ProductVariant) => void;
  onClose: () => void;
};

/**
 * Popup that asks which variant to add, opened from a product card.
 * Rendered into <body> because the card is transformed, which would break `position: fixed`.
 */
export function VariantDialog({ product, onConfirm, onClose }: Props) {
  const [variant, setVariant] = useState(product.variants[0]);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current
      ?.querySelector<HTMLInputElement>("input:checked")
      ?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={SPRING_SOFT}
        className="relative z-10 w-full max-w-md rounded-t-3xl bg-background p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
            <ProductThumbnail product={product} sizes="80px" />
          </div>
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-base leading-snug font-semibold text-ink"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-sm font-bold text-ink">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>

        <VariantPicker
          productId={`${product.id}-dialog`}
          variants={product.variants}
          selectedId={variant.id}
          onChange={setVariant}
        />

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-1 cursor-pointer rounded-full border border-ink/15 bg-white text-sm font-semibold text-ink transition hover:border-ink/40"
          >
            Hủy
          </button>
          <motion.button
            type="button"
            onClick={() => onConfirm(variant)}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className={buttonClass("dark", "min-h-11 flex-1 cursor-pointer")}
          >
            Thêm vào giỏ
          </motion.button>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
