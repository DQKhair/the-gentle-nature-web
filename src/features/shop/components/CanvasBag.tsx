import Image from "next/image";
import { useId } from "react";
import logoMark from "../assets/logo-mark.png";

/** Illustration of the canvas tote bag gifted with the skin-care combo, carrying the shop logo. */
export function CanvasBag({ className = "" }: { className?: string }) {
  const id = useId();
  const bodyGradient = `${id}-body`;
  const weave = `${id}-weave`;
  const shade = `${id}-shade`;

  return (
    <div className={`relative aspect-[4/5] ${className}`}>
      <svg
        viewBox="0 0 160 200"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={bodyGradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbf6ea" />
            <stop offset="1" stopColor="#eadfc4" />
          </linearGradient>
          <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.1" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <pattern
            id={weave}
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0h4M0 2h4" stroke="#b89f6e" strokeOpacity="0.22" />
            <path d="M0 0v4M2 0v4" stroke="#b89f6e" strokeOpacity="0.14" />
          </pattern>
        </defs>

        <ellipse cx="80" cy="194" rx="62" ry="5" fill="#000" opacity="0.18" />

        <path
          d="M48 74V52a32 32 0 0 1 64 0v22"
          fill="none"
          stroke="#b89f6e"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M48 74V52a32 32 0 0 1 64 0v22"
          fill="none"
          stroke="#e0cfa6"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M18 70h124l9 118a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z"
          fill={`url(#${bodyGradient})`}
        />
        <path
          d="M18 70h124l9 118a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z"
          fill={`url(#${weave})`}
        />
        <path d="M18 70h124l1 14H17z" fill={`url(#${shade})`} />
        <path
          d="M23 82h114"
          stroke="#b89f6e"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          fill="none"
        />
        <path
          d="M14 186h132"
          stroke="#b89f6e"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          fill="none"
        />
        <rect x="44" y="68" width="8" height="14" rx="2" fill="#b89f6e" />
        <rect x="108" y="68" width="8" height="14" rx="2" fill="#b89f6e" />
      </svg>
      <Image
        src={logoMark}
        alt=""
        width={72}
        height={72}
        className="absolute top-[58%] left-1/2 h-[38%] w-auto -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
