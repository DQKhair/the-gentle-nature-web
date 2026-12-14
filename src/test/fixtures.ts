import type { ChatSuggestion } from "@/features/chat/types";
import type { Product } from "@/features/shop/products";
import chatData from "./fixtures/chat.json";
import catalog from "./fixtures/products.json";

/*
 * A snapshot of the real catalog and chat questions, for tests only. The live data comes from the API;
 * tests use this snapshot instead of a network call.
 */
export const fixtureProducts = catalog.products as Product[];

export const fixtureChatSuggestions: ChatSuggestion[] = chatData.topics.map(
  ({ id, question, keywords, featured }) => ({ id, question, keywords, featured }),
);
