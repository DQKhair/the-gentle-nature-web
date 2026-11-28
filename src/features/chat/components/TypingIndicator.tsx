"use client";

import { motion } from "motion/react";

const DOTS = [0, 1, 2];

export function TypingIndicator() {
  return (
    <div
      role="status"
      aria-label="Trợ lý đang trả lời"
      className="inline-flex gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3.5 shadow-xs"
    >
      {DOTS.map((dot) => (
        <motion.span
          key={dot}
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
          className="h-2 w-2 rounded-full bg-brand"
        />
      ))}
    </div>
  );
}
