"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
};

const TILT_SPRING = { stiffness: 320, damping: 28, mass: 0.6 };

/** Interactive 3D tilt wrapper with a cursor-following radial spotlight. */
export function TiltCard({
  children,
  className = "",
  glowColor = "rgba(242, 166, 90, 0.18)",
  maxTilt = 6,
}: Props) {
  const shouldReduceMotion = useReducedMotion();
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);
  const glowOpacity = useMotionValue(0);

  const sx = useSpring(nx, TILT_SPRING);
  const sy = useSpring(ny, TILT_SPRING);
  const smoothGlow = useSpring(glowOpacity, { stiffness: 260, damping: 30 });

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const spotX = useTransform(sx, (v) => `${v * 100}%`);
  const spotY = useTransform(sy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${spotX} ${spotY}, ${glowColor}, transparent 75%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    nx.set((e.clientX - rect.left) / rect.width);
    ny.set((e.clientY - rect.top) / rect.height);
    glowOpacity.set(1);
  };

  const handlePointerLeave = () => {
    nx.set(0.5);
    ny.set(0.5);
    glowOpacity.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
      className={`relative ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight, opacity: smoothGlow }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      )}
      {children}
    </motion.div>
  );
}
