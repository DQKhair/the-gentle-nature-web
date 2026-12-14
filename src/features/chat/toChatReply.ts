import { formatPrice, productHref } from "../shop/products";
import { FREE_SHIPPING_THRESHOLD } from "../shop/shipping";
import type { ChatApiReply, ChatReply } from "./types";

const PLACEHOLDERS: Record<string, string> = {
  "{{freeShippingThreshold}}": formatPrice(FREE_SHIPPING_THRESHOLD),
};

/** Replaces {{...}} tokens, so chat answers never repeat business numbers that live in code. */
export const fillPlaceholders = (text: string) =>
  Object.entries(PLACEHOLDERS).reduce(
    (result, [token, value]) => result.replaceAll(token, value),
    text,
  );

/** Turns an API reply into what the chat shows: placeholders filled and product links added. */
export const toChatReply = (reply: ChatApiReply): ChatReply => ({
  ...reply,
  text: fillPlaceholders(reply.text),
  products: reply.products.map((product) => ({
    ...product,
    href: productHref(product),
  })),
});
