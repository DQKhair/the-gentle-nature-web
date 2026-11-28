"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { EASE_OUT_EXPO, SPRING_SNAPPY, SPRING_SOFT } from "../motion";
import { getCartItemName } from "../cart";
import { formatPrice } from "../products";
import { Bottle } from "./Bottle";
import { ProductThumbnail } from "./ProductThumbnail";
import { SectionLink } from "./SectionLink";
import { buttonClass } from "./Button";
import { FREE_SHIPPING_THRESHOLD } from "../shipping";
import { useCart } from "./CartContext";

/** Slide-over shopping cart drawer with free-shipping progress and item controls. */
export function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, updateQty, remove } =
    useCart();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  const progress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Giỏ hàng"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={SPRING_SOFT}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Giỏ hàng
                </h2>
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-sun px-2 text-xs font-bold text-ink">
                  {count}
                </span>
              </div>
              <motion.button
                type="button"
                aria-label="Đóng giỏ hàng"
                onClick={closeCart}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SNAPPY}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-lg text-ink transition hover:bg-ink hover:text-white"
              >
                ×
              </motion.button>
            </div>

            <div className="border-b border-black/5 bg-cream/70 px-6 py-3.5">
              <p className="text-xs font-medium text-ink">
                {remaining === 0
                  ? "Bạn đã được miễn phí vận chuyển!"
                  : `Mua thêm ${formatPrice(remaining)} để được miễn phí vận chuyển toàn quốc`}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                <motion.div
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-leaf to-sun"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-28 w-28 items-center justify-center rounded-full bg-cream"
                  >
                    <Bottle shape="pump" color="#7fb77e" className="h-20" />
                  </motion.div>
                  <p className="mt-5 font-semibold text-ink">
                    Giỏ hàng đang trống
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Khám phá các sản phẩm thiên nhiên dịu nhẹ cho cơ thể và gia
                    đình.
                  </p>
                  <SectionLink
                    href="/#products"
                    onClick={closeCart}
                    className={buttonClass("dark", "mt-6 px-6 py-2.5")}
                  >
                    Xem sản phẩm
                  </SectionLink>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map(({ lineId, product, variant, quantity }) => {
                      const itemName = getCartItemName(product, variant);
                      return (
                        <motion.li
                          key={lineId}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{
                            opacity: 0,
                            x: 32,
                            transition: { duration: 0.2 },
                          }}
                          transition={SPRING_SNAPPY}
                          className="flex items-center gap-4 rounded-2xl bg-white p-3.5 shadow-sm"
                        >
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                            <ProductThumbnail product={product} sizes="64px" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold text-ink">
                              {product.name}
                            </div>
                            <div className="mt-0.5 text-xs text-muted">
                              {formatPrice(product.price)} · {product.size}
                              {variant && ` · ${variant.label}`}
                            </div>
                            <div className="mt-2.5 flex items-center gap-2">
                              <div className="inline-flex items-center rounded-full bg-cream p-0.5">
                                <button
                                  type="button"
                                  aria-label={`Giảm số lượng ${itemName}`}
                                  onClick={() => updateQty(lineId, -1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold text-ink transition hover:bg-white"
                                >
                                  −
                                </button>
                                <span className="min-w-7 text-center text-xs font-semibold text-ink">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Tăng số lượng ${itemName}`}
                                  onClick={() => updateQty(lineId, 1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold text-ink transition hover:bg-white"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                type="button"
                                aria-label={`Xóa ${itemName}`}
                                onClick={() => remove(lineId)}
                                className="ml-auto text-xs text-muted transition hover:text-ink"
                              >
                                Xóa
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/5 bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Tạm tính</span>
                  <span
                    data-testid="cart-subtotal"
                    className="text-lg font-bold text-ink"
                  >
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <motion.button
                  type="button"
                  onClick={closeCart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={buttonClass("dark", "mt-4 w-full py-3")}
                >
                  Tiếp tục đặt hàng
                </motion.button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
