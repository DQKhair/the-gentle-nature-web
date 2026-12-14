import { redirect } from "next/navigation";
import { ApiError, fetchApi } from "@/lib/api";
import { ADMIN_LOGIN_PATH } from "../adminPaths";
import type { AdminChatTopic, AdminProduct } from "../types";
import { requireAdminToken } from "./adminSession";

const UNAUTHORIZED = 401;

/**
 * Calls an admin endpoint of the API with the signed-in admin's token. Never cached.
 * An expired or missing token sends the admin to the sign-in page.
 */
async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await requireAdminToken();
  try {
    return await fetchApi<T>(path, {
      ...init,
      cache: "no-store",
      headers: { ...init.headers, Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED) redirect(ADMIN_LOGIN_PATH);
    throw error;
  }
}

const MISSING_STATUSES = [400, 404];

async function orNullWhenMissing<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiError && MISSING_STATUSES.includes(error.status)) return null;
    throw error;
  }
}

const jsonBody = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const listAdminProducts = async () =>
  (await adminFetch<{ products: AdminProduct[] }>("/api/admin/products")).products;

/** The product, or null when the id is unknown or malformed. */
export const findAdminProduct = (id: string) =>
  orNullWhenMissing(async () =>
    (await adminFetch<{ product: AdminProduct }>(`/api/admin/products/${encodeURIComponent(id)}`))
      .product,
  );

export const createAdminProduct = async (values: unknown) =>
  (await adminFetch<{ product: AdminProduct }>("/api/admin/products", jsonBody("POST", values)))
    .product;

export const updateAdminProduct = async (id: string, values: unknown) =>
  (
    await adminFetch<{ product: AdminProduct }>(
      `/api/admin/products/${encodeURIComponent(id)}`,
      jsonBody("PATCH", values),
    )
  ).product;

export const deleteAdminProduct = (id: string) =>
  adminFetch<void>(`/api/admin/products/${encodeURIComponent(id)}`, { method: "DELETE" });

export const restoreAdminProduct = (id: string) =>
  adminFetch<{ product: AdminProduct }>(`/api/admin/products/${encodeURIComponent(id)}/restore`, { method: "POST" });

/** Sends the photos as multipart "images" fields; the API re-encodes them. */
export const uploadAdminProductImages = (id: string, files: File[]) => {
  const body = new FormData();
  for (const file of files) body.append("images", file, file.name);
  return adminFetch<{ product: AdminProduct }>(`/api/admin/products/${encodeURIComponent(id)}/images`, {
    method: "POST",
    body,
  });
};

export const updateAdminProductImageAlt = (id: string, imageId: string, alt: string) =>
  adminFetch<{ product: AdminProduct }>(
    `/api/admin/products/${encodeURIComponent(id)}/images/${encodeURIComponent(imageId)}`,
    jsonBody("PATCH", { alt }),
  );

export const reorderAdminProductImages = (id: string, imageIds: string[]) =>
  adminFetch<{ product: AdminProduct }>(
    `/api/admin/products/${encodeURIComponent(id)}/images/order`,
    jsonBody("PUT", { imageIds }),
  );

export const deleteAdminProductImage = (id: string, imageId: string) =>
  adminFetch<{ product: AdminProduct }>(`/api/admin/products/${encodeURIComponent(id)}/images/${encodeURIComponent(imageId)}`, {
    method: "DELETE",
  });

export const listAdminChatTopics = async () =>
  (await adminFetch<{ topics: AdminChatTopic[] }>("/api/admin/chat-topics")).topics;

/** The topic, or null when the id is unknown or malformed. */
export const findAdminChatTopic = (id: string) =>
  orNullWhenMissing(async () =>
    (await adminFetch<{ topic: AdminChatTopic }>(`/api/admin/chat-topics/${encodeURIComponent(id)}`))
      .topic,
  );

export const createAdminChatTopic = (values: unknown) =>
  adminFetch<{ topic: AdminChatTopic }>("/api/admin/chat-topics", jsonBody("POST", values));

export const updateAdminChatTopic = (id: string, values: unknown) =>
  adminFetch<{ topic: AdminChatTopic }>(
    `/api/admin/chat-topics/${encodeURIComponent(id)}`,
    jsonBody("PATCH", values),
  );

export const deleteAdminChatTopic = (id: string) =>
  adminFetch<void>(`/api/admin/chat-topics/${encodeURIComponent(id)}`, { method: "DELETE" });

/** Exchanges the admin's username and password for an API token. Not authenticated itself. */
export const requestAdminToken = (username: string, password: string) =>
  fetchApi<{ accessToken: string; expiresIn: number }>(
    "/api/auth/token",
    { ...jsonBody("POST", { username, password }), cache: "no-store" },
  );
