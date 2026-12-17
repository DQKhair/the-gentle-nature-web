import { createHash } from "node:crypto";

const IP_HEADERS = ["x-forwarded-for", "x-real-ip", "cf-connecting-ip"] as const;

/** Reads the visitor's IP address from standard proxy headers. Returns null when absent. */
export function extractClientIp(headers: Headers): string | null {
  for (const headerName of IP_HEADERS) {
    const rawValue = headers.get(headerName);
    if (!rawValue) continue;
    const firstEntry = rawValue.split(",")[0]?.trim();
    if (firstEntry) return firstEntry;
  }
  return null;
}

/** One-way hash of the visitor IP so rate limiting works without storing raw IPs. */
export function hashClientIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

/** Extracts and hashes the visitor IP from request headers, or returns null when unavailable. */
export function getClientIpHash(headers: Headers): string | null {
  const ip = extractClientIp(headers);
  return ip ? hashClientIp(ip) : null;
}
