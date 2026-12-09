import { describe, expect, it } from "vitest";
import { getProducts } from "../shop/api/products";
import { formatPrice } from "../shop/products";
import { FREE_SHIPPING_THRESHOLD } from "../shop/shipping";
import { getChatSuggestions, getChatTopics } from "./api/chatData";
import {
  FALLBACK_TEXT,
  buildReply,
  findBestTopic,
  parseChatRequest,
  suggestTopics,
} from "./chatEngine";

describe("parseChatRequest", () => {
  it("accepts a message or a topic id", () => {
    expect(parseChatRequest({ message: "  chào shop " })).toEqual({
      message: "chào shop",
    });
    expect(parseChatRequest({ topicId: "shipping-fee" })).toEqual({
      topicId: "shipping-fee",
    });
  });

  it("rejects empty, too long or malformed bodies", () => {
    for (const body of [
      null,
      "text",
      {},
      { message: "   " },
      { message: 42 },
      { message: "a".repeat(301) },
    ]) {
      expect(parseChatRequest(body)).toBeNull();
    }
  });
});

describe("chat answers", async () => {
  const [topics, products, suggestions] = await Promise.all([
    getChatTopics(),
    getProducts(),
    getChatSuggestions(),
  ]);

  it.each([
    ["Da mình bị mụn quá, dùng gì?", "oily-acne-skin"],
    ["ship bao nhieu vay shop", "shipping-fee"],
    ["Dầu gội nào cho tóc gàu?", "gentle-shampoo"],
    ["kem chong nang nao tot", "daily-sunscreen"],
    ["mẹ bầu dùng được không", "pregnancy-children"],
    ["làm sao để đặt hàng", "how-to-order"],
    ["bio clear lau inox được không", "surface-cleaner-bio-clear"],
    ["rửa chén có hại da tay không", "dish-soap-isure"],
    ["iwash giặt đồ em bé được không", "laundry-iwash"],
    ["bị hôi miệng dùng gì", "mouthwash-az-care"],
    ["mỏi vai gáy quá", "massage-balm-papaky"],
    ["có bọt vệ sinh cho nam không", "intimate-care-soothe"],
  ])("matches %s to %s", (message, topicId) => {
    expect(findBestTopic(message, topics)?.id).toBe(topicId);
  });

  it("answers a clicked suggestion with its products and fills placeholders", () => {
    const reply = buildReply({ topicId: "shipping-fee" }, topics, products);
    expect(reply.text).toContain(formatPrice(FREE_SHIPPING_THRESHOLD));
    expect(reply.text).not.toContain("{{");
    expect(reply.cta).toBe("zalo");

    const acne = buildReply({ topicId: "oily-acne-skin" }, topics, products);
    expect(acne.products.map((p) => p.slug)).toContain(
      "kem-mun-aori-bio-acne-spot-treatment",
    );
    expect(acne.products[0].href.startsWith("/products/")).toBe(true);
    expect(acne.suggestions.some((s) => s.id === "oily-acne-skin")).toBe(false);
  });

  it("offers the Zalo button in the contact answer without printing numbers", () => {
    const reply = buildReply({ topicId: "talk-to-shop" }, topics, products);
    expect(reply.cta).toBe("zalo");
    expect(reply.text).not.toMatch(/\d{9}/);
  });

  it("offers a canvas bag and no percentage discount with the combo", () => {
    const reply = buildReply({ topicId: "skin-care-combo" }, topics, products);
    expect(reply.text).toContain("túi vải canvas");
    expect(reply.text).not.toContain("%");
  });

  it("falls back to products of a category named in the message", () => {
    const reply = buildReply(
      { message: "cho mình xem sữa rửa mặt" },
      topics,
      products,
    );
    expect(reply.products.length).toBeGreaterThan(0);
    expect(reply.text).toContain("sữa rửa mặt");
  });

  it("returns the fallback with a fanpage button when nothing matches", () => {
    const reply = buildReply({ message: "xyz abc" }, topics, products);
    expect(reply.text).toBe(FALLBACK_TEXT);
    expect(reply.cta).toBe("fanpage");
    expect(buildReply({ topicId: "unknown" }, topics, products).text).toBe(
      FALLBACK_TEXT,
    );
  });

  it("suggests questions while typing, with or without accents", () => {
    expect(suggestTopics("gội", suggestions).map((s) => s.id)).toContain(
      "gentle-shampoo",
    );
    expect(suggestTopics("goi", suggestions).map((s) => s.id)).toContain(
      "gentle-shampoo",
    );
    expect(suggestTopics("", suggestions).every((s) => s.featured)).toBe(true);
    expect(suggestTopics("qwerty", suggestions)).toEqual([]);
  });
});
