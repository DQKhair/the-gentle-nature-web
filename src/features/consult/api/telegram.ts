import { NotifierNotConfiguredError } from "./NotifierNotConfiguredError";

const TELEGRAM_TIMEOUT_MS = 8000;

/**
 * Sends a plain-text message to the shop's Telegram chat. Server only: the token never reaches the browser.
 */
export async function sendTelegramMessage(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw new NotifierNotConfiguredError("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    },
  );
  if (!response.ok) {
    const body: { description?: string } = await response.json().catch(() => ({}));
    throw new Error(
      `Telegram request failed with status ${response.status}: ${body.description ?? "no description"}`,
    );
  }
}
