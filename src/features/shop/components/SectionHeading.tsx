"use client";

import { motion } from "motion/react";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "../motion";

/** Section heading with masked text reveal and animated botanical accent divider. */
export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="font-display text-3xl font-semibold text-ink md:text-4xl"
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
        className="mx-auto mt-3 h-0.5 w-16 origin-center rounded-full bg-gradient-to-r from-leaf via-sun to-leaf"
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-3 text-muted"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
