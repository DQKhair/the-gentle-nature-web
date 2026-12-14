"use server";

import { redirect } from "next/navigation";
import { PRODUCTS_TAG } from "@/lib/cacheTags";
import { adminProductPath, ADMIN_PRODUCTS_PATH } from "../adminPaths";
import {
  createAdminProduct,
  deleteAdminProduct,
  deleteAdminProductImage,
  reorderAdminProductImages,
  restoreAdminProduct,
  updateAdminProduct,
  updateAdminProductImageAlt,
  uploadAdminProductImages,
} from "../api/adminApi";
import { readText } from "../formText";
import { parseProductForm } from "../productForm";
import type { ActionState } from "../types";
import { expireStorefront } from "./expireStorefront";
import { toActionError } from "./toActionError";

/*
 * Every action expires the storefront's product cache, so the change shows on the next visit.
 * The API checks the admin token on each call: these actions are reachable by anyone who can POST.
 */

export async function createProduct(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseProductForm(formData);
  if ("error" in parsed) return parsed;
  let id: string;
  try {
    id = (await createAdminProduct(parsed.payload)).id;
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  redirect(adminProductPath(id));
}

export async function updateProduct(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseProductForm(formData);
  if ("error" in parsed) return parsed;
  try {
    await updateAdminProduct(readText(formData, "id"), parsed.payload);
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return { success: "Đã lưu sản phẩm" };
}

export async function deleteProduct(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await deleteAdminProduct(readText(formData, "id"));
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  redirect(ADMIN_PRODUCTS_PATH);
}

export async function restoreProduct(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await restoreAdminProduct(readText(formData, "id"));
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return { success: "Sản phẩm đã hiện lại trên website" };
}

export async function uploadProductImages(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const files = formData
    .getAll("images")
    .filter((value): value is File => value instanceof File && value.size > 0);
  if (!files.length) return { error: "Chọn ít nhất một ảnh" };
  try {
    await uploadAdminProductImages(readText(formData, "id"), files);
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return { success: `Đã thêm ${files.length} ảnh` };
}

export async function updateProductImageAlt(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await updateAdminProductImageAlt(
      readText(formData, "id"),
      readText(formData, "imageId"),
      readText(formData, "alt"),
    );
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return { success: "Đã lưu" };
}

/** `imageIds` is the full new order, comma separated, main photo first. */
export async function reorderProductImages(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await reorderAdminProductImages(
      readText(formData, "id"),
      readText(formData, "imageIds").split(","),
    );
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return {};
}

export async function deleteProductImage(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await deleteAdminProductImage(readText(formData, "id"), readText(formData, "imageId"));
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(PRODUCTS_TAG);
  return {};
}
