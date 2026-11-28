import chatData from "@/data/chat.json";
import { getProducts } from "../../shop/api/products";
import { buildReply, toSuggestion } from "../chatEngine";
import type { ChatRequest, ChatTopic } from "../types";

/*
 * Server-side chat data access. Topics come from src/data/chat.json, generated from the "chat"
 * sheet of data/products.xlsx (`npm run data:build`).
 *
 * To switch to a real AI or the NestJS backend later, change `answerChat` only, for example:
 *
 *   const res = await fetch(`${process.env.API_URL}/chat`, { method: "POST", body: JSON.stringify(request) });
 *   return (await res.json()).reply;
 *
 * The browser keeps calling POST /api/chat and does not need to change.
 */
const topics = chatData.topics as ChatTopic[];

export const getChatTopics = async () => topics;

export const getChatSuggestions = async () => topics.map(toSuggestion);

export async function answerChat(request: ChatRequest) {
  const [allTopics, products] = await Promise.all([
    getChatTopics(),
    getProducts(),
  ]);
  return buildReply(request, allTopics, products);
}
