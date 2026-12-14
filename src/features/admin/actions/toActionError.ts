import { ApiError } from "@/lib/api";
import type { ActionState } from "../types";

/**
 * Turns an API refusal (400, 404, 409, 415...) into a message for the form.
 * Anything else is rethrown, including the redirect Next.js throws to send the admin to the sign-in page.
 */
export function toActionError(error: unknown): ActionState {
  if (error instanceof ApiError) return { error: error.message };
  throw error;
}
