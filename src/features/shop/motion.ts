export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_SOFT = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 180,
  damping: 24,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;
