"use client";

import { useActionState } from "react";
import { uploadProductImages } from "../actions/productActions";
import { ActionMessage } from "./ActionMessage";
import { AdminField } from "./AdminField";
import { inputClass, primaryButtonClass } from "./adminStyles";

/** Adds photos after the existing ones. The API converts them to WebP and removes camera metadata. */
export function ProductImageUploadForm({ productId }: { productId: string }) {
  const [state, formAction, isPending] = useActionState(uploadProductImages, {});
  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="id" value={productId} />
      <AdminField
        label="Thêm ảnh"
        htmlFor="product-images"
        hint="JPG, PNG, WebP hoặc AVIF, tối đa 10 MB mỗi ảnh, tối đa 10 ảnh mỗi lần. Ảnh vuông hiển thị đẹp nhất."
      >
        <input
          id="product-images"
          name="images"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          required
          className={inputClass}
        />
      </AdminField>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isPending} className={primaryButtonClass}>
          {isPending ? "Đang tải lên..." : "Tải ảnh lên"}
        </button>
        <ActionMessage state={state} />
      </div>
    </form>
  );
}
