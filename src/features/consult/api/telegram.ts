const TELEGRAM_TIMEOUT_MS = 8000;

/** Thrown when the Telegram variables are missing, so the route can answer 503 instead of 502. */
export class TelegramNotConfiguredError extends Error {
  constructor() {
    super("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
  }
}

/**
 * Sends a plain-text message to the shop's Telegram chat. Server only: the token never reaches the browser.
 * Swap point: when the NestJS backend exists, this module is replaced by a call to it.
 */
export async function sendTelegramMessage(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new TelegramNotConfiguredError();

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
