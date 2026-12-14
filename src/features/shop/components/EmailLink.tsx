import { siteConfig } from "@/lib/site";

const ENVELOPE_PATH = "M4 6h16v12H4zM4 7l8 6 8-6";

/** Link that opens a mail to the support address. Renders nothing until NEXT_PUBLIC_SUPPORT_EMAIL is set. */
export function EmailLink({ className = "" }: { className?: string }) {
  if (!siteConfig.supportEmail) return null;
  return (
    <a
      href={`mailto:${siteConfig.supportEmail}`}
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold break-all transition duration-300 hover:-translate-y-0.5 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 fill-none stroke-current stroke-2"
      >
        <path d={ENVELOPE_PATH} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      {siteConfig.supportEmail}
    </a>
  );
}
