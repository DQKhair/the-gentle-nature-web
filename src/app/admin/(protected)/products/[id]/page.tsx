import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProduct, restoreProduct } from "@/features/admin/actions/productActions";
import { findAdminProduct } from "@/features/admin/api/adminApi";
import { ActionButton } from "@/features/admin/components/ActionButton";
import {
  dangerButtonClass,
  secondaryButtonClass,
} from "@/features/admin/components/adminStyles";
import { ProductForm } from "@/features/admin/components/ProductForm";
import { ProductImageManager } from "@/features/admin/components/ProductImageManager";
import { toProductFormValues } from "@/features/admin/productForm";
import { productHref } from "@/features/shop/products";

export const metadata: Metadata = { title: "Sửa sản phẩm" };

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const product = await findAdminProduct((await params).id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-ink">{product.name}</h1>
        <div className="flex flex-wrap gap-2">
          {product.deletedAt ? (
            <ActionButton
              action={restoreProduct}
              fields={{ id: product.id }}
              className={secondaryButtonClass}
            >
              Hiện lại trên website
            </ActionButton>
          ) : (
            <>
              <Link href={productHref(product)} className={secondaryButtonClass}>
                Xem trên website
              </Link>
              <ActionButton
                action={deleteProduct}
                fields={{ id: product.id }}
                className={dangerButtonClass}
                confirmMessage="Ẩn sản phẩm này khỏi website? Bạn có thể hiện lại sau."
              >
                Xóa
              </ActionButton>
            </>
          )}
        </div>
      </div>
      {product.deletedAt && (
        <p role="status" className="rounded-xl bg-white p-4 text-sm text-muted ring-1 ring-black/5">
          Sản phẩm đã bị xóa và không hiện trên website.
        </p>
      )}
      <ProductImageManager productId={product.id} images={product.images} />
      <ProductForm productId={product.id} values={toProductFormValues(product)} />
    </div>
  );
}
