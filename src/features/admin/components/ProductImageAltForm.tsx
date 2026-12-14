"use client";

import { updateProductImageAlt } from "../actions/productActions";
import { useKeptFormAction } from "../hooks/useKeptFormAction";
import type { AdminProductImage } from "../types";
import { ActionMessage } from "./ActionMessage";
import { inputClass, secondaryButtonClass } from "./adminStyles";

/** Edits the alt text that describes a photo to screen readers and search engines. */
export function ProductImageAltForm({
  productId,
  image,
}: {
  productId: string;
  image: AdminProductImage;
}) {
  const { state, isPending, handleSubmit } = useKeptFormAction(updateProductImageAlt);
  const inputId = `alt-${image.id}`;
  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-2">
      <input type="hidden" name="id" value={productId} />
      <input type="hidden" name="imageId" value={image.id} />
      <label htmlFor={inputId} className="text-xs font-semibold text-muted">
        Mô tả ảnh (alt)
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id={inputId}
          name="alt"
          defaultValue={image.alt}
          maxLength={300}
          className={`${inputClass} mt-0 min-w-0 flex-1`}
        />
        <button type="submit" disabled={isPending} className={secondaryButtonClass}>
          Lưu
        </button>
      </div>
      <ActionMessage state={state} />
    </form>
  );
}
