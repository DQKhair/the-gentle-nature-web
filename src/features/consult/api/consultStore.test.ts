import { afterEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "@/features/shop/api/products";
import { hasVariants } from "@/features/shop/products";
import {
  buildStoredConsultItems,
  evaluateConsultRateLimit,
  IP_HOURLY_LIMIT_MESSAGE,
  isConsultStoreConfigured,
  MAX_REQUESTS_PER_IP_PER_HOUR,
  MAX_REQUESTS_PER_PHONE_PER_DAY,
  PHONE_COOLDOWN_MESSAGE,
  PHONE_DAILY_LIMIT_MESSAGE,
} from "./consultStore";

describe("consultStore", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("reports whether DATABASE_URL is configured", () => {
    vi.stubEnv("DATABASE_URL", "");
    expect(isConsultStoreConfigured()).toBe(false);

    vi.stubEnv("DATABASE_URL", "postgresql://user:pass@host/db");
    expect(isConsultStoreConfigured()).toBe(true);
  });

  it("allows a request when all rate-limit counters are below their limits", () => {
    expect(
      evaluateConsultRateLimit({
        phone_recent_count: 0,
        phone_daily_count: MAX_REQUESTS_PER_PHONE_PER_DAY - 1,
        ip_hourly_count: MAX_REQUESTS_PER_IP_PER_HOUR - 1,
      }),
    ).toEqual({ allowed: true });
  });

  it("blocks when the same phone submitted within the cooldown window", () => {
    expect(
      evaluateConsultRateLimit({
        phone_recent_count: 1,
        phone_daily_count: 1,
        ip_hourly_count: 1,
      }),
    ).toEqual({
      allowed: false,
      reason: "phone-cooldown",
      message: PHONE_COOLDOWN_MESSAGE,
    });
  });

  it("blocks when the same phone reached the daily limit", () => {
    expect(
      evaluateConsultRateLimit({
        phone_recent_count: 0,
        phone_daily_count: MAX_REQUESTS_PER_PHONE_PER_DAY,
        ip_hourly_count: 1,
      }),
    ).toEqual({
      allowed: false,
      reason: "phone-daily-limit",
      message: PHONE_DAILY_LIMIT_MESSAGE,
    });
  });

  it("blocks when the same IP reached the hourly limit", () => {
    expect(
      evaluateConsultRateLimit({
        phone_recent_count: 0,
        phone_daily_count: 0,
        ip_hourly_count: MAX_REQUESTS_PER_IP_PER_HOUR,
      }),
    ).toEqual({
      allowed: false,
      reason: "ip-hourly-limit",
      message: IP_HOURLY_LIMIT_MESSAGE,
    });
  });

  it("builds stored product snapshots including variant labels", async () => {
    const products = await getProducts();
    const withVariants = products.find(hasVariants)!;
    const chosenVariant = withVariants.variants[0];

    const stored = buildStoredConsultItems(
      {
        name: "An",
        phone: "0912345678",
        consent: true,
        items: [{ slug: withVariants.slug, variantId: chosenVariant.id }],
      },
      products,
    );

    expect(stored).toEqual([
      {
        slug: withVariants.slug,
        productName: withVariants.name,
        variantId: chosenVariant.id,
        variantLabel: chosenVariant.label,
        size: withVariants.size,
        price: withVariants.price,
      },
    ]);
  });
});
