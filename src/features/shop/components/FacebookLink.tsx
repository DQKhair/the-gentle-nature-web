import { siteConfig } from "@/lib/site";

const FACEBOOK_ICON_PATH =
  "M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z";

type Props = {
  variant: "icon" | "pill";
  className?: string;
};

/** Link to the Facebook fanpage. Renders nothing until NEXT_PUBLIC_FACEBOOK_URL is set. */
export function FacebookLink({ variant, className = "" }: Props) {
  if (!siteConfig.facebookUrl) return null;
  const icon = (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-current"
    >
      <path d={FACEBOOK_ICON_PATH} />
    </svg>
  );
  return (
    <a
      href={siteConfig.facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        variant === "icon"
          ? `Fanpage Facebook ${siteConfig.localName}`
          : undefined
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full transition duration-300 hover:-translate-y-0.5 ${
        variant === "icon" ? "h-11 w-11" : "px-5 py-2.5 text-sm font-semibold"
      } ${className}`}
    >
      {icon}
      {variant === "pill" && "Theo dõi Fanpage"}
    </a>
  );
}
