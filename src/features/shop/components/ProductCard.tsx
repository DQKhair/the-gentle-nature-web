"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "../motion";
import { formatPrice, getCategory, type Product } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";
import { buttonClass } from "./Button";
import { TiltCard } from "./TiltCard";

const ADDED_FEEDBACK_MS = 900;

type Props = {
  product: Product;
  index: number;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, index, onAdd }: Props) {
  const category = getCategory(product.category);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    onAdd(product);
    setJustAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setJustAdded(false), ADDED_FEEDBACK_MS);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: EASE_OUT_EXPO }}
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
        <div
          className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl"
          style={{ background: tint(category.color) }}
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: category.color }}
            className="pointer-events-none absolute h-24 w-24 rounded-full opacity-20 blur-2xl transition duration-500 group-hover:scale-125 group-hover:opacity-45"
          />
          <Bottle
            shape={category.shape}
            color={category.color}
            className="relative h-40 transition duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-110 group-hover:rotate-3"
          />
        </div>
        <div className="mt-4 text-xs text-muted">
          {category.name} · {product.note}
        </div>
        <h3 className="mt-1 min-h-10 text-sm leading-snug font-semibold text-ink">{product.name}</h3>
        <div className="mt-1 text-xs text-gold">
          ★ {product.rating} <span className="text-muted">({product.reviews})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-bold text-ink">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <s className="text-xs text-muted">{formatPrice(product.oldPrice)}</s>
          )}
        </div>
        <div className="mt-auto pt-4">
          <motion.button
            type="button"
            aria-label="Thêm vào giỏ"
            onClick={handleAdd}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className={buttonClass("dark", "flex w-full cursor-pointer items-center justify-center py-2.5")}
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
    </motion.article>
  );
}
