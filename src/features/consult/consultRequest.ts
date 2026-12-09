export const MAX_CONSULT_ITEMS = 10;
export const MAX_NAME_LENGTH = 60;
const PHONE_LENGTH = 10;
const PHONE_SEPARATORS = [" ", ".", "-", "(", ")"];

/** A product the visitor wants advice about, with the chosen variant when the product has several. */
export type ConsultItem = { slug: string; variantId?: string };

/** Body of POST /api/consult. */
export type ConsultRequest = {
  name: string;
  phone: string;
  items: ConsultItem[];
  /** The visitor agreed to the privacy policy. Always true in a valid request. */
  consent: true;
};

const isDigit = (character: string) => character >= "0" && character <= "9";

/**
 * Turns a Vietnamese phone number typed by a visitor into the 10-digit local form ("0912345678").
 * Accepts spaces, dots, dashes and the "+84" or "84" prefix. Returns null when it is not a valid number.
 */
export function normalizePhone(input: string): string | null {
  let digits = input.trim();
  for (const separator of PHONE_SEPARATORS)
    digits = digits.replaceAll(separator, "");
  if (digits.startsWith("+84")) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("84") && digits.length === PHONE_LENGTH + 1)
    digits = `0${digits.slice(2)}`;
  const isValid =
    digits.length === PHONE_LENGTH &&
    digits.startsWith("0") &&
    [...digits].every(isDigit);
  return isValid ? digits : null;
}

const parseItems = (value: unknown): ConsultItem[] | null => {
  if (!Array.isArray(value)) return null;
  if (value.length === 0 || value.length > MAX_CONSULT_ITEMS) return null;
  const items: ConsultItem[] = [];
  for (const entry of value) {
    if (typeof entry !== "object" || entry === null) return null;
    const { slug, variantId } = entry as Record<string, unknown>;
    if (typeof slug !== "string" || !slug) return null;
    if (variantId !== undefined && typeof variantId !== "string") return null;
    items.push(variantId ? { slug, variantId } : { slug });
  }
  return items;
};

/** Spam bots fill the hidden "website" field of the form, real visitors never see it. */
export const isHoneypotFilled = (body: unknown) =>
  typeof body === "object" &&
  body !== null &&
  typeof (body as Record<string, unknown>).website === "string" &&
  (body as Record<string, string>).website.trim() !== "";

/** Validates the JSON body of POST /api/consult. Returns null for anything unexpected. */
export function parseConsultRequest(body: unknown): ConsultRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const { name, phone, items, consent } = body as Record<string, unknown>;
  if (consent !== true) return null;
  if (typeof phone !== "string") return null;
  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) return null;
  const cleanName = typeof name === "string" ? name.trim() : "";
  if (!cleanName || cleanName.length > MAX_NAME_LENGTH) return null;
  const parsedItems = parseItems(items);
  if (!parsedItems) return null;
  return {
    name: cleanName,
    phone: normalizedPhone,
    items: parsedItems,
    consent: true,
  };
}
