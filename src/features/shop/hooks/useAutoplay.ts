"use client";

import { useEffect, useState } from "react";

/** Cycles an index through `length` items every `intervalMs`, unless paused. */
export function useAutoplay(length: number, intervalMs: number, paused = false) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % length), intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, length, intervalMs]);

  const go = (target: number) => setIndex((target + length) % length);

  return { index, go };
}
