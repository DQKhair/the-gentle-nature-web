import type { Metadata } from "next";
import Link from "next/link";
import { ADMIN_NEW_PRODUCT_PATH } from "@/features/admin/adminPaths";
import { listAdminProducts } from "@/features/admin/api/adminApi";
import { AdminProductList } from "@/features/admin/components/AdminProductList";
import { primaryButtonClass } from "@/features/admin/components/adminStyles";

export const metadata: Metadata = { title: "Sản phẩm" };

export default async function AdminProductsPage() {
  const products = await listAdminProducts();
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-ink">Sản phẩm</h1>
        <Link href={ADMIN_NEW_PRODUCT_PATH} className={primaryButtonClass}>
          Thêm sản phẩm
        </Link>
      </div>
      <AdminProductList products={products} />
    </>
  );
}
