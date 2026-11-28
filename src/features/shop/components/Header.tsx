"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useState } from "react";
import { siteConfig } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import logoMark from "../assets/logo-mark.png";
import { navLinks } from "../content";
import { SPRING_SNAPPY } from "../motion";
import { formatPrice } from "../products";
import { CartDrawer } from "./CartDrawer";
import { FREE_SHIPPING_THRESHOLD } from "../shipping";
import { useCart } from "./CartContext";
import { ScrollProgress } from "./ScrollProgress";

export function Header() {
  const { count, isOpen, toast, openCart } = useCart();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  return (
    <>
      <div className="bg-ink py-2 text-center text-xs tracking-wide text-white">
        <span className="inline-block animate-pulse">
          Miễn phí vận chuyển cho đơn từ {formatPrice(FREE_SHIPPING_THRESHOLD)}
        </span>
      </div>
      <header
        className={`sticky top-0 z-40 border-b border-black/5 backdrop-blur-md transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-white/95 shadow-md" : "bg-white/80"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 ${
            scrolled ? "py-3" : "py-4"
          }`}
        >
          <Link
            href="/"
            aria-label={`${siteConfig.localName} - trang chủ`}
            className="flex items-center gap-3"
          >
            <Image
              src={logoMark}
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 md:h-11 md:w-11"
            />
            <span className="leading-tight">
              <span className="block text-lg font-bold text-brand md:text-xl">
                Tiệm Mộc <span className="text-brand-brown">Lành</span>
              </span>
              <span className="hidden text-[10px] tracking-[0.2em] text-brand-brown uppercase sm:block">
                {siteConfig.name}
              </span>
            </span>
          </Link>
          <nav
            aria-label="Menu chính"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-2 text-sm text-muted md:flex"
          >
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => setHoveredHref(href)}
                onFocus={() => setHoveredHref(href)}
                onBlur={() => setHoveredHref(null)}
                className="relative rounded-full px-3.5 py-1.5 transition-colors hover:text-ink"
              >
                {hoveredHref === href && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-cream"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            ))}
          </nav>
          <motion.button
            type="button"
            onClick={openCart}
            aria-expanded={isOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="cursor-pointer rounded-full bg-ink px-4 py-2 text-sm text-white shadow-sm"
          >
            Giỏ hàng
            <motion.span
              key={count}
              data-testid="cart-count"
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={SPRING_SNAPPY}
              className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-xs font-bold text-ink"
            >
              {count}
            </motion.span>
          </motion.button>
        </div>
        <ScrollProgress />
      </header>
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            role="status"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="fixed right-5 bottom-24 z-50 flex max-w-xs items-center gap-2.5 rounded-2xl bg-ink px-5 py-3 text-sm text-white shadow-2xl"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun text-xs font-bold text-ink"
            >
              ✓
            </span>
            <span>Đã thêm &quot;{toast}&quot; vào giỏ</span>
          </motion.div>
        )}
      </AnimatePresence>
      <CartDrawer />
    </>
  );
}
