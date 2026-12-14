import type { ProductImage } from "../shop/products";

/** Call to action shown under a reply. */
export type ChatCta = "fanpage" | "zalo";

/** A prepared question the browser can suggest while the visitor types. */
export type ChatSuggestion = {
  id: string;
  question: string;
  keywords: string[];
  featured: boolean;
};

export type ChatProduct = {
  slug: string;
  name: string;
  price: number;
  href: string;
  image?: ProductImage;
};

export type ChatReply = {
  topicId?: string;
  text: string;
  products: ChatProduct[];
  cta?: ChatCta;
  /** Follow-up questions offered under the reply. */
  suggestions: ChatSuggestion[];
};

/** A reply as the API sends it: product links and {{placeholders}} are filled in by the storefront. */
export type ChatApiReply = Omit<ChatReply, "products"> & {
  products: Omit<ChatProduct, "href">[];
};

/** Body of POST /api/chat: either a typed message or a clicked suggestion. */
export type ChatRequest = { message: string } | { topicId: string };
