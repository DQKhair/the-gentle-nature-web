"use client";

import { motion } from "motion/react";
import type { ChatSuggestion } from "../types";

type Props = {
  suggestions: ChatSuggestion[];
  onSelect: (suggestion: ChatSuggestion) => void;
};

export function SuggestionChips({ suggestions, onSelect }: Props) {
  return (
    <ul aria-label="Câu hỏi gợi ý" className="flex flex-wrap gap-2">
      {suggestions.map((suggestion, i) => (
        <motion.li
          key={suggestion.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 * i, duration: 0.25 }}
        >
          <button
            type="button"
            onClick={() => onSelect(suggestion)}
            className="cursor-pointer rounded-full border border-brand/25 bg-white px-3.5 py-2 text-left text-xs font-medium text-brand transition hover:border-brand hover:bg-brand hover:text-white"
          >
            {suggestion.question}
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
