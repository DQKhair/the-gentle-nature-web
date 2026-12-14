import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { signOut } from "../actions/authActions";
import { ADMIN_CHAT_TOPICS_PATH, ADMIN_PRODUCTS_PATH } from "../adminPaths";

const links = [
  { href: ADMIN_PRODUCTS_PATH, label: "Sản phẩm" },
  { href: ADMIN_CHAT_TOPICS_PATH, label: "Câu hỏi chat" },
];

/** Header of the signed-in admin screens. */
export function AdminNav() {
  return (
    <header className="border-b border-black/5 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <span className="font-heading text-lg font-bold text-brand">
          Quản trị {siteConfig.localName}
        </span>
        <nav aria-label="Quản trị" className="flex flex-1 gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-ink transition hover:bg-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="text-sm text-muted underline-offset-4 hover:underline">
          Xem website
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold text-muted transition hover:bg-cream"
          >
            Đăng xuất
          </button>
        </form>
      </div>
    </header>
  );
}
