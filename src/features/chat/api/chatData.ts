import { fetchApi, renderWithApi } from "@/lib/api";
import { CATALOG_REVALIDATE_SECONDS, CHAT_TOPICS_TAG } from "@/lib/cacheTags";
import type { ChatSuggestion } from "../types";

/** Server side: the questions the chat suggests, read once per render and cached like the catalog. */
export const getChatSuggestions = (): Promise<ChatSuggestion[]> =>
  renderWithApi(async () => {
    const { suggestions } = await fetchApi<{ suggestions: ChatSuggestion[] }>(
      "/api/chat/suggestions",
      { next: { tags: [CHAT_TOPICS_TAG], revalidate: CATALOG_REVALIDATE_SECONDS } },
    );
    return suggestions;
  });
