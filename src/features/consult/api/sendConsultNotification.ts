import { sendTelegramMessage } from "./telegram";
import { sendZaloMessage } from "./zalo";

const DEFAULT_CHANNEL = "telegram";

/** Returns the configured consult notification channel ("telegram" by default, or "zalo"). */
export function getConsultChannel(): string {
  return process.env.CONSULT_CHANNEL?.trim() || DEFAULT_CHANNEL;
}

/**
 * Delivers a consult request to the shop through the channel named in CONSULT_CHANNEL ("telegram" or "zalo").
 * An unset variable means Telegram. Swap point: when the NestJS backend exists, this module is replaced by a call to it.
 */
export async function sendConsultNotification(text: string): Promise<void> {
  const channel = getConsultChannel();
  if (channel === "zalo") return sendZaloMessage(text);
  if (channel === "telegram") return sendTelegramMessage(text);
  throw new Error(`CONSULT_CHANNEL must be "telegram" or "zalo", got "${channel}"`);
}
