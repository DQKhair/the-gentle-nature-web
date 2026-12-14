import { toChatReply } from "../toChatReply";
import type { ChatApiReply, ChatReply, ChatRequest } from "../types";

/** Keeps the typing indicator visible briefly so instant answers do not flash. */
const MIN_TYPING_MS = 500;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Browser side of the chat. /api/chat is forwarded to the API by a rewrite in next.config.ts. */
export async function requestChatReply(body: ChatRequest): Promise<ChatReply> {
  const [response] = await Promise.all([
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    wait(MIN_TYPING_MS),
  ]);
  if (!response.ok)
    throw new Error(`Chat API failed with status ${response.status}`);
  const data: { reply: ChatApiReply } = await response.json();
  return toChatReply(data.reply);
}
