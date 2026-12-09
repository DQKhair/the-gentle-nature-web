import { getZaloUrl } from "@/lib/site";

type Props = {
  phone: string;
  label: string;
  className?: string;
};

/** Link to one Zalo account. The phone number stays in the URL and is not printed. */
export function ZaloLink({ phone, label, className = "" }: Props) {
  return (
    <a
      href={getZaloUrl(phone)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0068ff] text-[11px] font-bold text-white"
      >
        Z
      </span>
      {label}
    </a>
  );
}
