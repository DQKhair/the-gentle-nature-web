import { describe, expect, it } from "vitest";
import { fixtureChatSuggestions as suggestions } from "@/test/fixtures";
import { suggestTopics } from "./suggestTopics";
import { fillPlaceholders } from "./toChatReply";

describe("suggestTopics", () => {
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

describe("fillPlaceholders", () => {
  it("replaces known tokens and leaves other text alone", () => {
    const text = fillPlaceholders("Miễn phí từ {{freeShippingThreshold}}.");
    expect(text).not.toContain("{{");
    expect(text).toContain("799.000");
    expect(fillPlaceholders("Không có gì")).toBe("Không có gì");
  });
});
