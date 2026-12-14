import { normalizeText } from "../chat/normalizeText";

/*
 * Lists are edited as plain text in the admin, one item per line, the same way the old spreadsheet worked.
 * These helpers convert between that text and the arrays the API stores.
 */
const PIPE = "|";

/** Splits a textarea into trimmed, non-empty lines. */
export const splitLines = (value = "") =>
  value
    .replaceAll("\r", "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export const joinLines = (lines: string[]) => lines.join("\n");

/** Splits "a | b | c" into trimmed parts. */
export const splitParts = (line: string) => line.split(PIPE).map((part) => part.trim());

export const joinParts = (parts: (string | undefined)[]) =>
  parts.filter((part) => part !== undefined && part !== "").join(` ${PIPE} `);

/** "Dầu gội Hoa Vương 250ml" becomes "dau-goi-hoa-vuong-250ml". */
export const toSlug = (text: string) => normalizeText(text).replaceAll(" ", "-");

/** Reads a text field of a submitted form. Missing fields read as an empty string. */
export const readText = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};

/** A whole number from a text field, or undefined when it is empty or not a number. */
export const readInteger = (formData: FormData, name: string) => {
  const text = readText(formData, name).replaceAll(".", "").replaceAll(",", "");
  if (!text) return undefined;
  const value = Number(text);
  return Number.isInteger(value) ? value : Number.NaN;
};

export const readCheckbox = (formData: FormData, name: string) =>
  formData.get(name) === "on";
