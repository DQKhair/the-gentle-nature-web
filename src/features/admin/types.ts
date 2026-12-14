import type { ChatCta } from "../chat/types";
import type { Product, ProductImage } from "../shop/products";

export type AdminProductImage = ProductImage & { id: string };

/** A product as the admin API returns it. */
export type AdminProduct = Omit<Product, "images"> & {
  images: AdminProductImage[];
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  /** Set when the product is hidden from the storefront. */
  deletedAt: string | null;
};

export type AdminChatTopic = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  productSlugs: string[];
  cta: ChatCta | null;
  featured: boolean;
  sortOrder: number;
};

/** What a Server Action returns to its form. */
export type ActionState = {
  error?: string;
  success?: string;
};
