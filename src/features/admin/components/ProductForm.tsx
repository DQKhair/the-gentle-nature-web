"use client";

import { categories } from "@/features/shop/products";
import { createProduct, updateProduct } from "../actions/productActions";
import { useKeptFormAction } from "../hooks/useKeptFormAction";
import type { ProductFormValues } from "../productForm";
import { PRODUCT_MAIN_FIELDS, PRODUCT_TEXT_FIELDS } from "../productFormFields";
import { ActionMessage } from "./ActionMessage";
import { AdminField } from "./AdminField";
import { cardClass, inputClass, primaryButtonClass } from "./adminStyles";
import { ProductTextField } from "./ProductTextField";

type ProductFormProps = {
  values: ProductFormValues;
  /** Set when editing an existing product. */
  productId?: string;
};

/** Create or edit a product. Lists are typed one item per line. */
export function ProductForm({ values, productId }: ProductFormProps) {
  const { state, isPending, handleSubmit } = useKeptFormAction(
    productId ? updateProduct : createProduct,
  );
  return (
    <form onSubmit={handleSubmit} className={`${cardClass} space-y-5`}>
      {productId && <input type="hidden" name="id" value={productId} />}
      <div className="grid gap-5 sm:grid-cols-2">
        {PRODUCT_MAIN_FIELDS.map((spec) => (
          <ProductTextField key={spec.name} spec={spec} value={values[spec.name]} />
        ))}
        <AdminField label="Danh mục" htmlFor="product-category">
          <select
            id="product-category"
            name="category"
            defaultValue={values.category}
            className={inputClass}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </AdminField>
        <label className="flex min-h-11 items-center gap-3 self-end text-sm font-semibold text-ink">
          <input
            type="checkbox"
            name="inStock"
            defaultChecked={values.inStock}
            className="h-5 w-5 accent-brand"
          />
          Còn hàng
        </label>
      </div>
      {PRODUCT_TEXT_FIELDS.map((spec) => (
        <ProductTextField key={spec.name} spec={spec} value={values[spec.name]} />
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isPending} className={primaryButtonClass}>
          {isPending ? "Đang lưu..." : productId ? "Lưu thay đổi" : "Tạo sản phẩm"}
        </button>
        <ActionMessage state={state} />
      </div>
    </form>
  );
}
