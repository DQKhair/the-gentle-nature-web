import { consultZaloUrl } from "@/lib/site";
import { buttonClass } from "./Button";

type Props = {
  variant?: "dark" | "sun";
  /** Layout and size classes, replacing the default button size. */
  className?: string;
  label?: string;
};

/** Link that opens the main Zalo consulting chat. */
export function ZaloChatLink({
  variant = "dark",
  className = "px-6 py-3",
  label = "Nhắn Zalo tư vấn",
}: Props) {
  return (
    <a
      href={consultZaloUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, `text-center ${className}`)}
    >
      {label}
    </a>
  );
}
