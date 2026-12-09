import type { ConsultRequest } from "../consultRequest";

/** The honeypot field is sent empty by the real form, see isHoneypotFilled. */
type ConsultPayload = ConsultRequest & { website: string };

/** Browser side of POST /api/consult. Throws an Error whose message can be shown to the visitor. */
export async function sendConsultRequest(
  payload: ConsultPayload,
): Promise<void> {
  const response = await fetch("/api/consult", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (response.ok) return;
  const body: { message?: string } = await response.json().catch(() => ({}));
  throw new Error(body.message ?? "Chưa gửi được yêu cầu, bạn thử lại sau nhé");
}
