import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Quản trị", template: "%s | Quản trị" },
  robots: { index: false, follow: false },
};

/** Shell of the admin area: plain, without the storefront header, chat and favorites. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-full flex-1 bg-cream">{children}</div>;
}
