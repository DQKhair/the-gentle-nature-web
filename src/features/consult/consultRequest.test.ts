import { describe, expect, it } from "vitest";
import {
  isHoneypotFilled,
  MAX_CONSULT_ITEMS,
  MAX_NAME_LENGTH,
  normalizePhone,
  parseConsultRequest,
} from "./consultRequest";

describe("normalizePhone", () => {
  it.each([
    ["0912345678", "0912345678"],
    ["0912 345 678", "0912345678"],
    ["0912.345.678", "0912345678"],
    ["091-234-5678", "0912345678"],
    ["+84912345678", "0912345678"],
    ["84912345678", "0912345678"],
  ])("accepts %s", (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });

  it.each(["", "abc", "12345", "091234567", "09123456789", "1912345678", "09123x5678"])(
    "rejects %s",
    (input) => {
      expect(normalizePhone(input)).toBeNull();
    },
  );
});

describe("parseConsultRequest", () => {
  const valid = {
    name: "  An  ",
    phone: "0912 345 678",
    items: [{ slug: "a" }, { slug: "b", variantId: "blue" }],
    consent: true,
  };

  it("cleans a valid body", () => {
    expect(parseConsultRequest(valid)).toEqual({
      name: "An",
      phone: "0912345678",
      items: [{ slug: "a" }, { slug: "b", variantId: "blue" }],
      consent: true,
    });
  });

  it.each([
    ["a body that is not an object", "text"],
    ["a missing phone", { ...valid, phone: undefined }],
    ["no consent", { ...valid, consent: undefined }],
    ["consent that is not true", { ...valid, consent: "yes" }],
    ["a missing name", { ...valid, name: undefined }],
    ["a blank name", { ...valid, name: "   " }],
    ["a bad phone", { ...valid, phone: "123" }],
    ["a name that is too long", { ...valid, name: "a".repeat(MAX_NAME_LENGTH + 1) }],
    ["no items", { ...valid, items: [] }],
    [
      "too many items",
      { ...valid, items: Array(MAX_CONSULT_ITEMS + 1).fill({ slug: "a" }) },
    ],
    ["an item without a slug", { ...valid, items: [{ variantId: "x" }] }],
    ["a variant that is not text", { ...valid, items: [{ slug: "a", variantId: 1 }] }],
  ])("rejects %s", (_label, body) => {
    expect(parseConsultRequest(body)).toBeNull();
  });
});

describe("isHoneypotFilled", () => {
  it("detects a filled hidden field only", () => {
    expect(isHoneypotFilled({ website: "http://spam" })).toBe(true);
    expect(isHoneypotFilled({ website: "  " })).toBe(false);
    expect(isHoneypotFilled({})).toBe(false);
    expect(isHoneypotFilled(null)).toBe(false);
  });
});
