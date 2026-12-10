import { NotifierNotConfiguredError } from "./NotifierNotConfiguredError";

const ZALO_TIMEOUT_MS = 8000;
const ZALO_MAX_TEXT_LENGTH = 2000;

/**
 * Sends a plain-text message through the shop's Zalo Bot (bot.zapps.me). Server only: the token never reaches the browser.
 * The API accepts 1 to 2000 characters, so longer text is cut.
 */
export async function sendZaloMessage(text: string): Promise<void> {
  const token = process.env.ZALO_BOT_TOKEN;
  const chatId = process.env.ZALO_CHAT_ID;
  if (!token || !chatId) {
    throw new NotifierNotConfiguredError("ZALO_BOT_TOKEN or ZALO_CHAT_ID");
  }

  const response = await fetch(
    `https://bot-api.zaloplatforms.com/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text.slice(0, ZALO_MAX_TEXT_LENGTH),
      }),
      signal: AbortSignal.timeout(ZALO_TIMEOUT_MS),
    },
  );
  const body: { ok?: boolean; description?: string } = await response
    .json()
    .catch(() => ({}));
  if (!response.ok || body.ok === false) {
    throw new Error(
      `Zalo request failed with status ${response.status}: ${body.description ?? "no description"}`,
    );
  }
}
