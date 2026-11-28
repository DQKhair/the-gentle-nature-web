import { useId } from "react";
import type { BottleShape } from "../products";

type Props = {
  shape: BottleShape;
  color: string;
  className?: string;
};

const LABEL = ["THE GENTLE", "NATURE"] as const;

/** Decorative product illustration. Product names are always rendered as text next to it. */
export function Bottle({ shape, color, className }: Props) {
  const isJar = shape === "jar";
  const gradientId = `bottle-${useId()}`;
  const labelY = isJar ? 128 : 84;

  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.85" />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="190" rx="38" ry="6" fill="#000" opacity="0.12" />
      {shape === "pump" && (
        <>
          <rect x="52" y="6" width="30" height="8" rx="3" fill="#2f3a35" />
          <rect x="56" y="12" width="8" height="26" fill="#2f3a35" />
          <rect x="42" y="36" width="36" height="12" rx="3" fill="#e9e4da" />
          <rect
            x="30"
            y="46"
            width="60"
            height="140"
            rx="16"
            fill={`url(#${gradientId})`}
          />
        </>
      )}
      {shape === "bottle" && (
        <>
          <rect x="44" y="14" width="32" height="22" rx="5" fill="#e9e4da" />
          <rect x="50" y="34" width="20" height="12" fill={color} />
          <rect
            x="28"
            y="44"
            width="64"
            height="142"
            rx="22"
            fill={`url(#${gradientId})`}
          />
        </>
      )}
      {shape === "tube" && (
        <>
          <path d="M34 20h52l6 150H28z" fill={`url(#${gradientId})`} />
          <rect
            x="28"
            y="166"
            width="64"
            height="12"
            rx="2"
            fill="#000"
            opacity="0.18"
          />
          <rect x="44" y="4" width="32" height="18" rx="4" fill="#e9e4da" />
        </>
      )}
      {isJar && (
        <>
          <rect x="22" y="96" width="76" height="14" rx="5" fill="#e9e4da" />
          <rect
            x="26"
            y="108"
            width="68"
            height="76"
            rx="14"
            fill={`url(#${gradientId})`}
          />
        </>
      )}
      <rect
        x="38"
        y={labelY}
        width="44"
        height={isJar ? 32 : 56}
        rx="6"
        fill="#fff"
        opacity="0.92"
      />
      {LABEL.map((line, i) => (
        <text
          key={line}
          x="60"
          y={labelY + 20 + i * 10}
          textAnchor="middle"
          fontSize="5.5"
          fontWeight="700"
          letterSpacing="0.6"
          fill="#2f3a35"
        >
          {line}
        </text>
      ))}
      <path
        d="M40 60v90"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
