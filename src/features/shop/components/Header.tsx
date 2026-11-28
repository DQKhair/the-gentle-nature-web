"use client";

import { navLinks } from "../content";
import { siteConfig } from "@/lib/site";
import { useCart } from "./CartContext";

export function Header() {
  const { count, toast } = useCart();
  return (
    <>
      <div className="bg-ink py-2 text-center text-xs tracking-wide text-white">
        <span className="inline-block animate-pulse">Miễn phí vận chuyển cho đơn từ 299.000đ</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="font-display text-xl font-semibold text-ink">
            {siteConfig.name}
          </a>
          <nav aria-label="Menu chính" className="hidden gap-8 text-sm text-muted md:flex">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="link-underline">
                {label}
              </a>
            ))}
          </nav>
          <div className="rounded-full bg-ink px-4 py-2 text-sm text-white">
            Giỏ hàng
            <span
              key={count}
              data-testid="cart-count"
              className="pop ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-xs font-bold text-ink"
            >
              {count}
            </span>
          </div>
        </div>
      </header>
      {toast && (
        <div
          role="status"
          className="toast fixed right-5 bottom-5 z-50 max-w-xs rounded-2xl bg-ink px-5 py-3 text-sm text-white shadow-2xl"
        >
          Đã thêm &quot;{toast}&quot; vào giỏ
        </div>
      )}
    </>
  );
}
