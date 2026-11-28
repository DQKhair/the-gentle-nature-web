import Link from "next/link";
import { buttonClass } from "@/features/shop/components/Button";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Không tìm thấy sản phẩm
      </h1>
      <p className="mt-3 text-muted">
        Sản phẩm có thể đã ngừng bán hoặc đường dẫn không đúng.
      </p>
      <Link href="/#products" className={`${buttonClass("dark")} mt-8`}>
        Xem tất cả sản phẩm
      </Link>
    </main>
  );
}
