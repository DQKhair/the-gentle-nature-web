import type { Metadata } from "next";
import { ProductForm } from "@/features/admin/components/ProductForm";
import { EMPTY_PRODUCT_FORM } from "@/features/admin/productForm";

export const metadata: Metadata = { title: "Thêm sản phẩm" };

export default function NewProductPage() {
  return (
    <>
      <h1 className="mb-2 font-heading text-3xl font-bold text-ink">Thêm sản phẩm</h1>
      <p className="mb-6 text-sm text-muted">
        Ghi đúng thông tin của nhà cung cấp. Không ghi công dụng chữa bệnh, đánh giá hay giảm giá chưa có thật.
        Thêm ảnh sau khi tạo sản phẩm.
      </p>
      <ProductForm values={EMPTY_PRODUCT_FORM} />
    </>
  );
}
