"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { ADMIN_LOGIN_PATH, ADMIN_PRODUCTS_PATH } from "../adminPaths";
import { requestAdminToken } from "../api/adminApi";
import { clearAdminToken, saveAdminToken } from "../api/adminSession";
import { readText } from "../formText";
import type { ActionState } from "../types";

const TOO_MANY_REQUESTS = 429;

export async function signIn(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const username = readText(formData, "username");
  const password = formData.get("password");
  if (!username || typeof password !== "string" || !password)
    return { error: "Nhập tên đăng nhập và mật khẩu" };

  try {
    const { accessToken, expiresIn } = await requestAdminToken(username, password);
    await saveAdminToken(accessToken, expiresIn);
  } catch (error) {
    if (error instanceof ApiError && error.status === TOO_MANY_REQUESTS)
      return { error: "Bạn thử sai quá nhiều lần, hãy đợi một phút rồi thử lại" };
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
  redirect(ADMIN_PRODUCTS_PATH);
}

export async function signOut() {
  await clearAdminToken();
  redirect(ADMIN_LOGIN_PATH);
}
