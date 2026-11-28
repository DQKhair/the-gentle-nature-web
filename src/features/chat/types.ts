import type { ProductImage } from "../shop/products";

/** Call to action shown under a reply. */
export type ChatCta = "fanpage" | "cart";

/** One prepared question and its answer, as stored in the "chat" sheet of data/products.xlsx. */
export type ChatTopic = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  productSlugs: string[];
  cta?: ChatCta;
  featured: boolean;
};

/** The part of a topic the browser needs to suggest questions while typing. */
export type ChatSuggestion = Pick<
  ChatTopic,
  "id" | "question" | "keywords" | "featured"
>;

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

/** Body of POST /api/chat: either a typed message or a clicked suggestion. */
export type ChatRequest = { message: string } | { topicId: string };
