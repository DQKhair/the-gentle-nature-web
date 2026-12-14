import Link from "next/link";
import { formatPrice, getCategory } from "@/features/shop/products";
import { restoreProduct } from "../actions/productActions";
import { adminProductPath } from "../adminPaths";
import type { AdminProduct } from "../types";
import { ActionButton } from "./ActionButton";
import { cardClass, secondaryButtonClass } from "./adminStyles";

/** Every product, in catalog order. Deleted products stay listed so they can be restored. */
export function AdminProductList({ products }: { products: AdminProduct[] }) {
  if (!products.length)
    return <p className="text-muted">Chưa có sản phẩm nào.</p>;
  return (
    <ul className="space-y-3">
      {products.map((product) => (
        <li
          key={product.id}
          className={`${cardClass} flex flex-wrap items-center gap-4 ${product.deletedAt ? "opacity-60" : ""}`}
        >
          <div className="min-w-0 flex-1">
            <Link
              href={adminProductPath(product.id)}
              className="font-semibold text-ink underline-offset-4 hover:underline"
            >
              {product.name}
            </Link>
            <p className="mt-1 text-sm text-muted">
              {getCategory(product.category).name} · {product.size} · {formatPrice(product.price)} ·{" "}
              {product.images.length} ảnh
              {!product.inStock && " · Hết hàng"}
            </p>
          </div>
          {product.deletedAt ? (
            <ActionButton
              action={restoreProduct}
              fields={{ id: product.id }}
              className={secondaryButtonClass}
            >
              Hiện lại
            </ActionButton>
          ) : (
            <Link href={adminProductPath(product.id)} className={secondaryButtonClass}>
              Sửa
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
