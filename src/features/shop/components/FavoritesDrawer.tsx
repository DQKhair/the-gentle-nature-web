"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect } from "react";
import { SPRING_SNAPPY, SPRING_SOFT } from "../motion";
import { formatPrice, hasVariants, productHref } from "../products";
import { Bottle } from "./Bottle";
import { ConsultButton } from "@/features/consult/components/ConsultButton";
import { buttonClass } from "./Button";
import { useFavorites } from "./FavoritesContext";
import { ProductThumbnail } from "./ProductThumbnail";
import { VariantPicker } from "./VariantPicker";
import { SectionLink } from "./SectionLink";

/** Slide-over collection of the products the visitor saved, with a shortcut to ask the shop on Zalo. */
export function FavoritesDrawer() {
  const {
    favorites,
    count,
    isOpen,
    closeFavorites,
    removeFavorite,
    changeFavoriteVariant,
  } = useFavorites();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFavorites();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeFavorites]);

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
            onClick={closeFavorites}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Bộ sưu tập yêu thích"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={SPRING_SOFT}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Bộ sưu tập yêu thích
                </h2>
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-sun px-2 text-xs font-bold text-ink">
                  {count}
                </span>
              </div>
              <motion.button
                type="button"
                aria-label="Đóng bộ sưu tập yêu thích"
                onClick={closeFavorites}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SNAPPY}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-cream text-lg text-ink transition hover:bg-ink hover:text-white"
              >
                ×
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {favorites.length === 0 ? (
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
                    Bạn chưa lưu sản phẩm nào
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Bấm biểu tượng trái tim trên sản phẩm để lưu lại và xem lại
                    sau.
                  </p>
                  <SectionLink
                    href="/#products"
                    onClick={closeFavorites}
                    className={buttonClass("dark", "mt-6 px-6 py-2.5")}
                  >
                    Xem sản phẩm
                  </SectionLink>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {favorites.map(({ product, variant }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{
                          opacity: 0,
                          x: 32,
                          transition: { duration: 0.2 },
                        }}
                        transition={SPRING_SNAPPY}
                        className="rounded-2xl bg-white p-3.5 shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                            <ProductThumbnail product={product} sizes="64px" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={productHref(product)}
                              onClick={closeFavorites}
                              className="block truncate text-sm font-semibold text-ink hover:text-brand"
                            >
                              {product.name}
                            </Link>
                            <div className="mt-0.5 text-xs text-muted">
                              {formatPrice(product.price)} · {product.size}
                            </div>
                          </div>
                          <button
                            type="button"
                            aria-label={`Bỏ ${product.name} khỏi yêu thích`}
                            onClick={() => removeFavorite(product)}
                            className="min-h-11 cursor-pointer px-2 text-xs text-muted transition hover:text-ink"
                          >
                            Bỏ
                          </button>
                        </div>
                        {hasVariants(product) && variant && (
                          <VariantPicker
                            productId={`${product.id}-favorite`}
                            variants={product.variants}
                            selectedId={variant.id}
                            onChange={(next) =>
                              changeFavoriteVariant(product, next)
                            }
                            className="mt-3"
                          />
                        )}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {favorites.length > 0 && (
              <div className="border-t border-black/5 bg-white px-6 py-5">
                <p className="text-sm text-muted">
                  Để lại số điện thoại, tiệm sẽ tư vấn cho bạn về các sản phẩm
                  đã lưu.
                </p>
                <ConsultButton
                  selections={favorites}
                  className="mt-3 w-full py-3"
                />
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
