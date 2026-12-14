import { containsPhrase, normalizeText } from "./normalizeText";
import type { ChatSuggestion } from "./types";

/** Longest message the API accepts. */
export const MAX_MESSAGE_LENGTH = 300;

const MAX_SUGGESTIONS = 4;

/** Suggestions for the text being typed, with or without accents. An empty query returns the featured questions. */
export function suggestTopics(
  query: string,
  suggestions: ChatSuggestion[],
  limit = MAX_SUGGESTIONS,
) {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery)
    return suggestions.filter((s) => s.featured).slice(0, limit);
  return suggestions
    .filter(
      (suggestion) =>
        normalizeText(suggestion.question).includes(normalizedQuery) ||
        suggestion.keywords.some((keyword) => {
          const phrase = normalizeText(keyword);
          return (
            phrase.includes(normalizedQuery) ||
            containsPhrase(normalizedQuery, phrase)
          );
        }),
    )
    .slice(0, limit);
}
