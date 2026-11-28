"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SPRING_SNAPPY } from "../motion";
import {
  discountPercent,
  formatPrice,
  getCategory,
  type Product,
  type ProductVariant,
} from "../products";
import { buttonClass } from "./Button";
import { FREE_SHIPPING_TEXT } from "../shipping";
import { VariantPicker } from "./VariantPicker";
import { useCart } from "./CartContext";
import { getCartItemName } from "../cart";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;
const ADDED_FEEDBACK_MS = 1200;

const stepperButton =
  "flex h-11 w-11 cursor-pointer items-center justify-center text-lg text-ink transition hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink";

export function ProductInfo({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const { add, openCart } = useCart();
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [variant, setVariant] = useState<ProductVariant | undefined>(
    product.variants[0],
  );
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const actionsRef = useRef<HTMLDivElement>(null);
  const actionsVisible = useInView(actionsRef, { initial: true });

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const discount = discountPercent(product);
  const highlights = [
    FREE_SHIPPING_TEXT,
    product.suitableFor && `Phù hợp: ${product.suitableFor}`,
    product.origin && `Xuất xứ: ${product.origin}`,
  ].filter((text): text is string => Boolean(text));

  const handleAdd = () => {
    add(product, quantity, variant);
    setJustAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setJustAdded(false),
      ADDED_FEEDBACK_MS,
    );
  };

  const handleBuyNow = () => {
    add(product, quantity, variant);
    openCart();
  };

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
          onChange={setVariant}
        />
      )}

      <div ref={actionsRef} className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex items-center overflow-hidden rounded-full border border-ink/15 bg-white">
          <button
            type="button"
            aria-label="Giảm số lượng"
            disabled={quantity <= MIN_QUANTITY}
            onClick={() => setQuantity((q) => q - 1)}
            className={stepperButton}
          >
            −
          </button>
          <output
            aria-live="polite"
            aria-label="Số lượng"
            className="w-10 text-center font-semibold text-ink"
          >
            {quantity}
          </output>
          <button
            type="button"
            aria-label="Tăng số lượng"
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => setQuantity((q) => q + 1)}
            className={stepperButton}
          >
            +
          </button>
        </div>

        <motion.button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_SNAPPY}
          className={buttonClass(
            "dark",
            "min-w-44 flex-1 cursor-pointer px-6 py-3",
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={justAdded ? "added" : "idle"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="block"
            >
              {justAdded ? "✓ Đã thêm vào giỏ" : "Thêm vào giỏ"}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleBuyNow}
          disabled={!product.inStock}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_SNAPPY}
          className={buttonClass("sun", "cursor-pointer px-6 py-3")}
        >
          Mua ngay
        </motion.button>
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
              <div className="truncate text-xs text-muted">
                {getCartItemName(product, variant)}
              </div>
              <div className="font-bold text-ink">
                {formatPrice(product.price * quantity)}
              </div>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className={buttonClass("dark", "cursor-pointer px-6 py-3")}
            >
              Thêm vào giỏ
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
