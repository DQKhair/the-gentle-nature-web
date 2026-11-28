import { COMBO_DISCOUNT_PERCENT } from "../shop/content";
import {
  categories,
  formatPrice,
  getPrimaryImage,
  pickProductsBySlug,
  productHref,
  type Product,
} from "../shop/products";
import { FREE_SHIPPING_THRESHOLD } from "../shop/shipping";
import { containsPhrase, normalizeText } from "./normalizeText";
import type {
  ChatProduct,
  ChatReply,
  ChatRequest,
  ChatSuggestion,
  ChatTopic,
} from "./types";

export const MAX_MESSAGE_LENGTH = 300;
const MAX_SUGGESTIONS = 4;
const MAX_FOLLOW_UPS = 3;
const MAX_PRODUCTS = 4;

export const FALLBACK_TEXT =
  "Xin lỗi bạn, hiện tại hệ thống chưa tìm thấy thông tin phù hợp với câu hỏi này. Bạn thử chọn một câu gợi ý bên dưới hoặc nhắn Fanpage để tiệm hỗ trợ trực tiếp nhé.";

const PLACEHOLDERS: Record<string, string> = {
  "{{freeShippingThreshold}}": formatPrice(FREE_SHIPPING_THRESHOLD),
  "{{comboDiscount}}": String(COMBO_DISCOUNT_PERCENT),
};

/** Replaces {{...}} tokens so answers in Excel never repeat numbers that live in code. */
export const fillPlaceholders = (text: string) =>
  Object.entries(PLACEHOLDERS).reduce(
    (result, [token, value]) => result.replaceAll(token, value),
    text,
  );

export const toSuggestion = ({
  id,
  question,
  keywords,
  featured,
}: ChatTopic): ChatSuggestion => ({
  id,
  question,
  keywords,
  featured,
});

const toChatProduct = (product: Product): ChatProduct => ({
  slug: product.slug,
  name: product.name,
  price: product.price,
  href: productHref(product),
  image: getPrimaryImage(product),
});

/** Validates the JSON body of POST /api/chat. Returns null for anything unexpected. */
export function parseChatRequest(body: unknown): ChatRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const { message, topicId } = body as Record<string, unknown>;
  if (typeof topicId === "string" && topicId.trim())
    return { topicId: topicId.trim() };
  if (typeof message !== "string") return null;
  const trimmed = message.trim();
  if (!trimmed || trimmed.length > MAX_MESSAGE_LENGTH) return null;
  return { message: trimmed };
}

/** Each keyword found in the message adds its word count, so specific phrases win over single words. */
export function scoreTopic(
  normalizedMessage: string,
  topic: Pick<ChatTopic, "keywords">,
) {
  return topic.keywords.reduce((score, keyword) => {
    const phrase = normalizeText(keyword);
    return containsPhrase(normalizedMessage, phrase)
      ? score + phrase.split(" ").length
      : score;
  }, 0);
}

/** The highest scoring topic, or undefined when no keyword matches. Ties keep the sheet order. */
export function findBestTopic(message: string, topics: ChatTopic[]) {
  const normalized = normalizeText(message);
  let best: ChatTopic | undefined;
  let bestScore = 0;
  for (const topic of topics) {
    const score = scoreTopic(normalized, topic);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}

/** Suggestions for the text being typed. An empty query returns the featured questions. */
export function suggestTopics(
  query: string,
  suggestions: ChatSuggestion[],
  limit = MAX_SUGGESTIONS,
) {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery)
    return suggestions.filter((s) => s.featured).slice(0, limit);
  return suggestions
    .filter(
      (suggestion) =>
        normalizeText(suggestion.question).includes(normalizedQuery) ||
        suggestion.keywords.some((keyword) => {
          const phrase = normalizeText(keyword);
          return (
            phrase.includes(normalizedQuery) ||
            containsPhrase(normalizedQuery, phrase)
          );
        }),
    )
    .slice(0, limit);
}

const followUps = (topics: ChatTopic[], currentId?: string) =>
  topics
    .filter((topic) => topic.featured && topic.id !== currentId)
    .slice(0, MAX_FOLLOW_UPS)
    .map(toSuggestion);

function replyFromTopic(
  topic: ChatTopic,
  topics: ChatTopic[],
  products: Product[],
): ChatReply {
  return {
    topicId: topic.id,
    text: fillPlaceholders(topic.answer),
    products: pickProductsBySlug(products, topic.productSlugs)
      .slice(0, MAX_PRODUCTS)
      .map(toChatProduct),
    ...(topic.cta && { cta: topic.cta }),
    suggestions: followUps(topics, topic.id),
  };
}

function replyFromCategory(
  message: string,
  topics: ChatTopic[],
  products: Product[],
): ChatReply | undefined {
  const normalized = normalizeText(message);
  const category = categories.find((c) =>
    containsPhrase(normalized, normalizeText(c.name)),
  );
  if (!category) return undefined;
  const matches = products.filter(
    (product) => product.category === category.id,
  );
  if (!matches.length) return undefined;
  return {
    text: `Đây là sản phẩm ${category.name.toLowerCase()} đang có ở tiệm:`,
    products: matches.slice(0, MAX_PRODUCTS).map(toChatProduct),
    suggestions: followUps(topics),
  };
}

const fallbackReply = (topics: ChatTopic[]): ChatReply => ({
  text: FALLBACK_TEXT,
  products: [],
  cta: "fanpage",
  suggestions: followUps(topics),
});

/** Builds the answer for a clicked suggestion or a typed message. */
export function buildReply(
  request: ChatRequest,
  topics: ChatTopic[],
  products: Product[],
): ChatReply {
  if ("topicId" in request) {
    const topic = topics.find((t) => t.id === request.topicId);
    return topic
      ? replyFromTopic(topic, topics, products)
      : fallbackReply(topics);
  }
  const topic = findBestTopic(request.message, topics);
  if (topic) return replyFromTopic(topic, topics, products);
  return (
    replyFromCategory(request.message, topics, products) ??
    fallbackReply(topics)
  );
}
