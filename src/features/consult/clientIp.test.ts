import { describe, expect, it } from "vitest";
import { extractClientIp, getClientIpHash, hashClientIp } from "./clientIp";

describe("clientIp", () => {
  it("reads the first IP from x-forwarded-for", () => {
    const headers = new Headers({
      "x-forwarded-for": " 203.0.113.10, 10.0.0.1 ",
    });
    expect(extractClientIp(headers)).toBe("203.0.113.10");
  });

  it("falls back to x-real-ip and cf-connecting-ip", () => {
    expect(extractClientIp(new Headers({ "x-real-ip": "198.51.100.7" }))).toBe(
      "198.51.100.7",
    );
    expect(
      extractClientIp(new Headers({ "cf-connecting-ip": "192.0.2.42" })),
    ).toBe("192.0.2.42");
  });

  it("returns null when no IP header is present", () => {
    expect(extractClientIp(new Headers())).toBeNull();
    expect(getClientIpHash(new Headers())).toBeNull();
  });

  it("hashes the same IP deterministically without returning the raw IP", () => {
    const first = hashClientIp("203.0.113.10");
    const second = hashClientIp("203.0.113.10");
    expect(first).toBe(second);
    expect(first).toHaveLength(64);
    expect(first).not.toContain("203.0.113.10");
  });
});
