type Props = {
  /** Blinking eyes and a swaying antenna leaf. Disabled automatically for reduced motion by globals.css. */
  animated?: boolean;
  className?: string;
};

/** The shop's assistant mascot: a friendly robot with the brand leaf on its antenna. */
export function AssistantRobot({ animated = false, className = "" }: Props) {
  const eyeClass = animated ? "robot-blink" : "";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <line
        x1="32"
        y1="15"
        x2="32"
        y2="8"
        stroke="#4b7a55"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className={animated ? "robot-sway" : ""}
        d="M32 9c-1-5 2.5-8.5 8-8.5 0 5.5-3.5 9-8 8.5z"
        fill="#7fb77e"
        stroke="#4b7a55"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="6" y="29" width="6" height="13" rx="3" fill="#4b7a55" />
      <rect x="52" y="29" width="6" height="13" rx="3" fill="#4b7a55" />
      <rect
        x="10"
        y="15"
        width="44"
        height="40"
        rx="15"
        fill="#ffffff"
        stroke="#354f35"
        strokeWidth="2.5"
      />
      <rect x="16" y="22" width="32" height="22" rx="10" fill="#2f3a35" />
      <ellipse
        className={eyeClass}
        cx="25.5"
        cy="31.5"
        rx="3.4"
        ry="4.2"
        fill="#9ef0b0"
      />
      <ellipse
        className={eyeClass}
        cx="38.5"
        cy="31.5"
        rx="3.4"
        ry="4.2"
        fill="#9ef0b0"
      />
      <circle cx="26.6" cy="30" r="1.1" fill="#ffffff" />
      <circle cx="39.6" cy="30" r="1.1" fill="#ffffff" />
      <path
        d="M27.5 38.5q4.5 3 9 0"
        fill="none"
        stroke="#9ef0b0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="49" r="2.6" fill="#f2a65a" opacity="0.7" />
      <circle cx="46" cy="49" r="2.6" fill="#f2a65a" opacity="0.7" />
    </svg>
  );
}
