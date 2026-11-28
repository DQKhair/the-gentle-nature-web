"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline scroll progress bar pinned to the bottom edge of the sticky header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[3px] origin-left bg-gradient-to-r from-leaf via-sun to-gold"
    />
  );
}
