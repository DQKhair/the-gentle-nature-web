// No runtime imports in this file: scripts/excel-to-json.mts loads it directly with Node.
import type { Benefit, CategoryId, Product, ProductImage } from "../products";

/** One spreadsheet row, as plain text keyed by column header. */
export type SheetRow = Record<string, string>;

export const PRODUCT_COLUMNS = [
  "id",
  "slug",
  "name",
  "category",
  "price",
  "oldPrice",
  "badge",
  "size",
  "summary",
  "description",
  "benefits",
  "ingredients",
  "usage",
  "cautions",
  "suitableFor",
  "origin",
  "inStock",
  "images",
  "sourceUrl",
] as const;

const REQUIRED = [
  "id",
  "slug",
  "name",
  "category",
  "price",
  "size",
  "summary",
  "description",
] as const;
const SLUG_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789-";
const YES = ["true", "1", "yes", "có", "co", "x"];
const IMAGE_ROOT = "/images/";
const IMAGE_EXTENSIONS = [".webp", ".avif", ".jpg", ".jpeg", ".png"];
const ALT_SEPARATOR = "|";

/** Splits a multi-line cell (Alt+Enter in Excel) into trimmed, non-empty lines. */
export const splitLines = (value = "") =>
  value
    .replaceAll("\r", "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** "Title: text" lines become benefits. A line without a colon becomes a title only. */
export const parseBenefits = (value = ""): Benefit[] =>
  splitLines(value).map((line) => {
    const colon = line.indexOf(":");
    if (colon < 0) return { title: line, text: "" };
    return {
      title: line.slice(0, colon).trim(),
      text: line.slice(colon + 1).trim(),
    };
  });

/**
 * One image per line: "/images/products/slug/01.webp" or "/images/... | alt text".
 * Images without alt text get "<product name> - ảnh <n>".
 */
export const parseImages = (
  value: string | undefined,
  productName: string,
): ProductImage[] =>
  splitLines(value).map((line, index) => {
    const separator = line.indexOf(ALT_SEPARATOR);
    const src = (separator < 0 ? line : line.slice(0, separator)).trim();
    const alt = separator < 0 ? "" : line.slice(separator + 1).trim();
    return { src, alt: alt || `${productName} - ảnh ${index + 1}` };
  });

const isValidImagePath = (src: string) =>
  src.startsWith(IMAGE_ROOT) &&
  !src.includes("..") &&
  IMAGE_EXTENSIONS.some((ext) => src.toLowerCase().endsWith(ext));

const isValidSlug = (slug: string) =>
  slug.length > 0 &&
  !slug.startsWith("-") &&
  !slug.endsWith("-") &&
  [...slug].every((ch) => SLUG_CHARS.includes(ch));

const optional = (value: string | undefined) =>
  value?.trim() ? value.trim() : undefined;

/**
 * Converts spreadsheet rows into validated products.
 * Throws one error that lists every problem, so a bad sheet never produces a half-valid JSON file.
 */
export function parseProductRows(
  rows: SheetRow[],
  categoryIds: readonly CategoryId[],
): Product[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const products: Product[] = [];

  rows.forEach((row, index) => {
    const line = `Dòng ${index + 2}`;
    const get = (key: string) => (row[key] ?? "").trim();

    if (REQUIRED.every((key) => !get(key))) return;

    const missing = REQUIRED.filter((key) => !get(key));
    if (missing.length) errors.push(`${line}: thiếu cột ${missing.join(", ")}`);

    const id = get("id");
    const slug = get("slug");
    const category = get("category") as CategoryId;
    const price = Number(get("price"));
    const oldPriceText = get("oldPrice");
    const oldPrice = oldPriceText ? Number(oldPriceText) : undefined;

    if (id && seenIds.has(id)) errors.push(`${line}: id "${id}" bị trùng`);
    if (slug && seenSlugs.has(slug))
      errors.push(`${line}: slug "${slug}" bị trùng`);
    if (slug && !isValidSlug(slug))
      errors.push(`${line}: slug "${slug}" chỉ được dùng a-z, 0-9 và dấu "-"`);
    if (get("category") && !categoryIds.includes(category)) {
      errors.push(
        `${line}: category "${get("category")}" không hợp lệ (${categoryIds.join(", ")})`,
      );
    }
    if (get("price") && !(Number.isInteger(price) && price > 0))
      errors.push(`${line}: price phải là số nguyên dương`);
    if (
      oldPrice !== undefined &&
      !(Number.isInteger(oldPrice) && oldPrice > price)
    ) {
      errors.push(`${line}: oldPrice phải là số nguyên lớn hơn price`);
    }

    const images = parseImages(row.images, get("name"));
    for (const image of images) {
      if (!isValidImagePath(image.src)) {
        errors.push(
          `${line}: ảnh "${image.src}" phải nằm trong ${IMAGE_ROOT} và có đuôi ${IMAGE_EXTENSIONS.join(", ")}`,
        );
      }
    }

    seenIds.add(id);
    seenSlugs.add(slug);

    products.push({
      id,
      slug,
      name: get("name"),
      category,
      price,
      ...(oldPrice !== undefined && { oldPrice }),
      ...(optional(row.badge) && { badge: optional(row.badge) }),
      size: get("size"),
      summary: get("summary"),
      description: get("description"),
      benefits: parseBenefits(row.benefits),
      ingredients: splitLines(row.ingredients),
      usage: splitLines(row.usage),
      cautions: splitLines(row.cautions),
      ...(optional(row.suitableFor) && {
        suitableFor: optional(row.suitableFor),
      }),
      ...(optional(row.origin) && { origin: optional(row.origin) }),
      inStock:
        get("inStock") === "" || YES.includes(get("inStock").toLowerCase()),
      images,
    });
  });

  if (errors.length)
    throw new Error(`File Excel có lỗi:\n- ${errors.join("\n- ")}`);
  return products;
}
