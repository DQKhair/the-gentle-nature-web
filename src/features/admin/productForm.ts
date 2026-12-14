import type { Benefit, ProductVariant } from "../shop/products";
import { VARIANT_TONE_IDS, type VariantTone } from "../shop/variantTones";
import {
  joinLines,
  joinParts,
  readCheckbox,
  readInteger,
  readText,
  splitLines,
  splitParts,
  toSlug,
} from "./formText";
import type { AdminProduct } from "./types";

/** The body the admin sends to POST and PATCH /admin/products. The API validates it again. */
export type ProductPayload = {
  slug: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number | null;
  badge: string;
  size: string;
  summary: string;
  description: string;
  benefits: Benefit[];
  ingredients: string[];
  usage: string[];
  cautions: string[];
  suitableFor: string;
  origin: string;
  inStock: boolean;
  variants: ProductVariant[];
  sortOrder: number;
};

/** The text shown in each form field. */
export type ProductFormValues = Record<
  Exclude<keyof ProductPayload, "inStock">,
  string
> & { inStock: boolean };

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  slug: "",
  name: "",
  category: "shampoo",
  price: "",
  oldPrice: "",
  badge: "",
  size: "",
  summary: "",
  description: "",
  benefits: "",
  ingredients: "",
  usage: "",
  cautions: "",
  suitableFor: "",
  origin: "",
  inStock: true,
  variants: "",
  sortOrder: "0",
};

const isVariantTone = (tone: string): tone is VariantTone =>
  (VARIANT_TONE_IDS as readonly string[]).includes(tone);

/** "Tiêu đề: nội dung" per line. A line without a colon is a title only. */
const parseBenefits = (text: string): Benefit[] =>
  splitLines(text).map((line) => {
    const colon = line.indexOf(":");
    if (colon < 0) return { title: line, text: "" };
    return { title: line.slice(0, colon).trim(), text: line.slice(colon + 1).trim() };
  });

/** "mã | tên hiển thị" or "mã | tên hiển thị | màu" per line, for example "men | Nam | blue". */
const parseVariants = (text: string): ProductVariant[] =>
  splitLines(text).map((line) => {
    const [id = "", label = "", tone = ""] = splitParts(line);
    return { id, label, ...(isVariantTone(tone) && { tone }) };
  });

/** Reads the product form. Returns the payload, or a message for the first problem the API would reject. */
export function parseProductForm(
  formData: FormData,
): { payload: ProductPayload } | { error: string } {
  const name = readText(formData, "name");
  const price = readInteger(formData, "price");
  const oldPrice = readInteger(formData, "oldPrice");
  const sortOrder = readInteger(formData, "sortOrder") ?? 0;

  if (price === undefined || Number.isNaN(price) || price <= 0)
    return { error: "Giá bán phải là số nguyên dương, ví dụ 189000" };
  if (oldPrice !== undefined && (Number.isNaN(oldPrice) || oldPrice <= price))
    return { error: "Giá cũ phải là số và lớn hơn giá bán, hoặc để trống" };
  if (Number.isNaN(sortOrder) || sortOrder < 0)
    return { error: "Thứ tự phải là số nguyên từ 0" };

  return {
    payload: {
      slug: readText(formData, "slug") || toSlug(name),
      name,
      category: readText(formData, "category"),
      price,
      oldPrice: oldPrice ?? null,
      badge: readText(formData, "badge"),
      size: readText(formData, "size"),
      summary: readText(formData, "summary"),
      description: readText(formData, "description"),
      benefits: parseBenefits(readText(formData, "benefits")),
      ingredients: splitLines(readText(formData, "ingredients")),
      usage: splitLines(readText(formData, "usage")),
      cautions: splitLines(readText(formData, "cautions")),
      suitableFor: readText(formData, "suitableFor"),
      origin: readText(formData, "origin"),
      inStock: readCheckbox(formData, "inStock"),
      variants: parseVariants(readText(formData, "variants")),
      sortOrder,
    },
  };
}

/** Fills the form from a stored product. */
export const toProductFormValues = (product: AdminProduct): ProductFormValues => ({
  slug: product.slug,
  name: product.name,
  category: product.category,
  price: String(product.price),
  oldPrice: product.oldPrice ? String(product.oldPrice) : "",
  badge: product.badge ?? "",
  size: product.size,
  summary: product.summary,
  description: product.description,
  benefits: joinLines(
    product.benefits.map(({ title, text }) => (text ? `${title}: ${text}` : title)),
  ),
  ingredients: joinLines(product.ingredients),
  usage: joinLines(product.usage),
  cautions: joinLines(product.cautions),
  suitableFor: product.suitableFor ?? "",
  origin: product.origin ?? "",
  inStock: product.inStock,
  variants: joinLines(
    product.variants.map(({ id, label, tone }) => joinParts([id, label, tone])),
  ),
  sortOrder: String(product.sortOrder),
});
