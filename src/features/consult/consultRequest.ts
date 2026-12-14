/*
 * The consult form's checks in the browser. The API validates the request again and has the final say.
 */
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
