"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "../motion";

/** Global motion configuration respecting OS reduced-motion preferences. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}>
      {children}
    </MotionConfig>
  );
}
