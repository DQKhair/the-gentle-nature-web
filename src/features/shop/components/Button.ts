const base =
  "shine inline-block rounded-full text-sm font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  dark: "bg-ink text-white",
  sun: "bg-sun text-ink",
} as const;

/** Class names shared by every call-to-action, for both `<a>` and `<button>`. */
export function buttonClass(
  variant: keyof typeof variants,
  size = "px-8 py-3.5 hover:scale-105",
) {
  return `${base} ${variants[variant]} ${size}`;
}
