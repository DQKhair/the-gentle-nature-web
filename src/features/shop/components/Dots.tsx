"use client";

import { motion } from "motion/react";
import { SPRING_SNAPPY } from "../motion";

type Props = {
  count: number;
  active: number;
  label: string;
  onSelect: (index: number) => void;
  className?: string;
};

export function Dots({ count, active, label, onSelect, className = "" }: Props) {
  return (
    <div className={`flex justify-center gap-2 ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const isActive = i === active;
        return (
          <motion.button
            key={i}
            type="button"
            layout
            aria-label={`${label} ${i + 1}`}
            aria-current={isActive}
            onClick={() => onSelect(i)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={SPRING_SNAPPY}
            className={`h-2.5 cursor-pointer rounded-full transition-colors ${
              isActive ? "w-8 bg-ink" : "w-2.5 bg-ink/30 hover:bg-ink/50"
            }`}
          />
        );
      })}
    </div>
  );
}
