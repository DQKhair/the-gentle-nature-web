import { categories, type Category, type CategoryId } from "./categories";
import type { VariantTone } from "./variantTones";

export {
  categories,
  type BottleShape,
  type Category,
  type CategoryId,
} from "./categories";

export type Benefit = { title: string; text: string };

export type ProductImage = { src: string; alt: string };

/** A choice the buyer makes for the same product and price, for example a color or men/women. */
export type ProductVariant = { id: string; label: string; tone?: VariantTone };

/** A question customers ask about a product, with the shop's answer. */
export type Faq = { question: string; answer: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  badge?: string;
  size: string;
  summary: string;
  description: string;
  benefits: Benefit[];
  ingredients: string[];
  usage: string[];
  cautions: string[];
  /** Empty when the shop has not written any questions for this product. */
  faqs: Faq[];
  suitableFor?: string;
  origin?: string;
  inStock: boolean;
  images: ProductImage[];
  /** Empty when the product comes in one version only. */
  variants: ProductVariant[];
};

export type CategoryFilter = CategoryId | "all";

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    value,
  );

export const getCategory = (id: CategoryId) =>
  categories.find((c) => c.id === id) as Category;

export const filterProducts = (list: Product[], category: CategoryFilter) =>
  category === "all" ? list : list.filter((p) => p.category === category);

/** Product photos carry small text, so they are served at a higher quality than other images. */
export const PRODUCT_IMAGE_QUALITY = 90;

/** The first image is the main product photo. */
export const getPrimaryImage = (
  product: Pick<Product, "images">,
): ProductImage | undefined => product.images[0];

/** Products in the same order as `slugs`. Unknown slugs are skipped. */
export const pickProductsBySlug = (list: Product[], slugs: readonly string[]) =>
  slugs
    .map((slug) => list.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));

/** The product whose photo represents a category: the first one listed in the catalog. */
export const getCategoryCover = (list: Product[], categoryId: CategoryId) =>
  list.find((product) => product.category === categoryId);

export const hasVariants = (product: Pick<Product, "variants">) =>
  product.variants.length > 0;

export const productHref = (product: Pick<Product, "slug">) =>
  `/products/${product.slug}`;

/** Same-category products first, then the rest of the catalog, never including the product itself. */
export function getRelatedProducts(
  list: Product[],
  product: Product,
  limit = 4,
) {
  const others = list.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export const discountPercent = (
  product: Pick<Product, "price" | "oldPrice">,
) =>
  product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
