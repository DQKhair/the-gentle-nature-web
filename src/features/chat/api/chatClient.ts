import type { ChatReply, ChatRequest } from "../types";

/** Keeps the typing indicator visible briefly so instant answers do not flash. */
const MIN_TYPING_MS = 500;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Browser side of the chat API. */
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
  const data: { reply: ChatReply } = await response.json();
  return data.reply;
}
