"use server";

import { redirect } from "next/navigation";
import { CHAT_TOPICS_TAG } from "@/lib/cacheTags";
import { adminChatTopicPath, ADMIN_CHAT_TOPICS_PATH } from "../adminPaths";
import {
  createAdminChatTopic,
  deleteAdminChatTopic,
  updateAdminChatTopic,
} from "../api/adminApi";
import { parseChatTopicForm } from "../chatTopicForm";
import { readText } from "../formText";
import type { ActionState } from "../types";
import { expireStorefront } from "./expireStorefront";
import { toActionError } from "./toActionError";

export async function createChatTopic(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseChatTopicForm(formData);
  if ("error" in parsed) return parsed;
  try {
    await createAdminChatTopic({ id: parsed.id, ...parsed.payload });
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(CHAT_TOPICS_TAG);
  redirect(adminChatTopicPath(parsed.id));
}

export async function updateChatTopic(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseChatTopicForm(formData);
  if ("error" in parsed) return parsed;
  try {
    await updateAdminChatTopic(parsed.id, parsed.payload);
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(CHAT_TOPICS_TAG);
  return { success: "Đã lưu câu hỏi" };
}

export async function deleteChatTopic(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await deleteAdminChatTopic(readText(formData, "id"));
  } catch (error) {
    return toActionError(error);
  }
  expireStorefront(CHAT_TOPICS_TAG);
  redirect(ADMIN_CHAT_TOPICS_PATH);
}
