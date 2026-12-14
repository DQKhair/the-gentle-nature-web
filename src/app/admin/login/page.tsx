import type { Metadata } from "next";
import { LoginForm } from "@/features/admin/components/LoginForm";
import { cardClass } from "@/features/admin/components/adminStyles";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function AdminLoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5 py-10">
      <div className={cardClass}>
        <h1 className="font-heading text-2xl font-bold text-brand">Quản trị {siteConfig.localName}</h1>
        <p className="mt-1 mb-6 text-sm text-muted">Đăng nhập để quản lý sản phẩm và câu hỏi chat.</p>
        <LoginForm />
      </div>
    </main>
  );
}
