import type { ConsultRequest } from "../consultRequest";

/** The real form sends the hidden "website" field empty; bots fill it and the API ignores their request. */
type ConsultPayload = ConsultRequest & { website: string };

const SEND_ERROR = "Chưa gửi được yêu cầu, bạn thử lại sau nhé";
const TOO_MANY_REQUESTS_ERROR =
  "Bạn đã gửi nhiều yêu cầu liên tiếp, bạn thử lại sau ít phút nhé";
const TOO_MANY_REQUESTS = 429;

/**
 * Browser side of POST /api/consult, which a rewrite in next.config.ts forwards to the API.
 * Throws an Error whose message can be shown to the visitor.
 */
export async function sendConsultRequest(
  payload: ConsultPayload,
): Promise<void> {
  const response = await fetch("/api/consult", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (response.ok) return;
  if (response.status === TOO_MANY_REQUESTS)
    throw new Error(TOO_MANY_REQUESTS_ERROR);
  const body: { message?: unknown } = await response.json().catch(() => ({}));
  // Messages written for visitors are plain text; validation details are a list and stay hidden.
  throw new Error(typeof body.message === "string" ? body.message : SEND_ERROR);
}
