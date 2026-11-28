// No runtime imports in this file: it is shared by the browser, the server and the Node data script.

const COMBINING_MARKS_START = 0x300;
const COMBINING_MARKS_END = 0x36f;

const isCombiningMark = (char: string) => {
  const code = char.codePointAt(0) ?? 0;
  return code >= COMBINING_MARKS_START && code <= COMBINING_MARKS_END;
};

const isWordChar = (char: string) =>
  (char >= "a" && char <= "z") || (char >= "0" && char <= "9");

/**
 * Lowercases, removes Vietnamese accents ("Sữa rửa mặt" becomes "sua rua mat"),
 * turns punctuation into spaces and collapses repeated spaces.
 */
export function normalizeText(value: string) {
  const plain = [...value.normalize("NFD")]
    .filter((char) => !isCombiningMark(char))
    .join("")
    .toLowerCase()
    .replaceAll("đ", "d");
  return [...plain]
    .map((char) => (isWordChar(char) ? char : " "))
    .join("")
    .split(" ")
    .filter(Boolean)
    .join(" ");
}

/** True when `phrase` appears in `text` as whole words. Both must already be normalized. */
export const containsPhrase = (text: string, phrase: string) =>
  phrase.length > 0 && ` ${text} `.includes(` ${phrase} `);
