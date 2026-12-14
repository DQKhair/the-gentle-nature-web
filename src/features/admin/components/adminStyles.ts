/** Class names shared by the admin screens. 16 px text on inputs keeps iOS from zooming. */
export const inputClass =
  "mt-1.5 w-full rounded-xl bg-white px-4 py-2.5 text-base text-ink ring-1 ring-black/10 outline-none transition focus:ring-2 focus:ring-brand";

export const labelClass = "block text-sm font-semibold text-ink";

export const hintClass = "mt-1 text-xs text-muted";

export const cardClass = "rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6";

const buttonBase =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButtonClass = `${buttonBase} bg-brand text-white hover:bg-leaf`;

export const secondaryButtonClass = `${buttonBase} bg-white text-ink ring-1 ring-black/10 hover:bg-cream`;

export const dangerButtonClass = `${buttonBase} bg-white text-red-700 ring-1 ring-red-200 hover:bg-red-50`;
