import { neon } from "@neondatabase/serverless";
import type { Product } from "../../shop/products";
import type { ConsultRequest } from "../consultRequest";

export const PHONE_COOLDOWN_MINUTES = 1;
export const MAX_REQUESTS_PER_PHONE_PER_DAY = 5;
export const MAX_REQUESTS_PER_IP_PER_HOUR = 5;
const MAX_ERROR_MESSAGE_LENGTH = 500;

export const PHONE_COOLDOWN_MESSAGE =
  "Số điện thoại này vừa gửi yêu cầu tư vấn. Bạn vui lòng chờ 1 phút trước khi gửi thêm nhé.";
export const PHONE_DAILY_LIMIT_MESSAGE =
  "Số điện thoại này đã gửi nhiều yêu cầu trong hôm nay. Bạn có thể nhắn trực tiếp qua Zalo hoặc Fanpage để được hỗ trợ nhanh nhé.";
export const IP_HOURLY_LIMIT_MESSAGE =
  "Bạn đã gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau nhé.";

export type StoredConsultItem = {
  slug: string;
  productName: string;
  variantId?: string;
  variantLabel?: string;
  size: string;
  price: number;
};

export type SaveConsultRecordInput = {
  name: string;
  phone: string;
  items: StoredConsultItem[];
  clientIpHash: string | null;
  notificationChannel: string;
};

export type ConsultRateLimitReason =
  | "phone-cooldown"
  | "phone-daily-limit"
  | "ip-hourly-limit";

export type ConsultRateLimitResult =
  | { allowed: true }
  | { allowed: false; reason: ConsultRateLimitReason; message: string };

type RateLimitCountsRow = {
  phone_recent_count: number;
  phone_daily_count: number;
  ip_hourly_count: number;
};

const getDatabaseUrl = () => process.env.DATABASE_URL?.trim() ?? "";

/** True when Neon Postgres is configured for saving consult requests and enforcing rate limits. */
export function isConsultStoreConfigured(): boolean {
  return getDatabaseUrl().length > 0;
}

const getSqlClient = () => {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }
  return neon(databaseUrl);
};

/** Snapshots the selected products so the shop owner can read them directly in Neon even if the catalog changes later. */
export function buildStoredConsultItems(
  request: ConsultRequest,
  products: Product[],
): StoredConsultItem[] {
  return request.items.flatMap(({ slug, variantId }) => {
    const product = products.find((candidate) => candidate.slug === slug);
    if (!product) return [];
    const variant = product.variants.find(({ id }) => id === variantId);
    return [
      {
        slug: product.slug,
        productName: product.name,
        ...(variant ? { variantId: variant.id, variantLabel: variant.label } : {}),
        size: product.size,
        price: product.price,
      },
    ];
  });
}

/** Pure evaluator for the database rate-limit counts, exported for direct unit testing. */
export function evaluateConsultRateLimit(
  counts: RateLimitCountsRow,
): ConsultRateLimitResult {
  if (counts.phone_recent_count > 0) {
    return {
      allowed: false,
      reason: "phone-cooldown",
      message: PHONE_COOLDOWN_MESSAGE,
    };
  }
  if (counts.phone_daily_count >= MAX_REQUESTS_PER_PHONE_PER_DAY) {
    return {
      allowed: false,
      reason: "phone-daily-limit",
      message: PHONE_DAILY_LIMIT_MESSAGE,
    };
  }
  if (counts.ip_hourly_count >= MAX_REQUESTS_PER_IP_PER_HOUR) {
    return {
      allowed: false,
      reason: "ip-hourly-limit",
      message: IP_HOURLY_LIMIT_MESSAGE,
    };
  }
  return { allowed: true };
}

/** Checks phone cooldown, daily phone cap and hourly IP cap in a single Neon Postgres query. */
export async function checkConsultRateLimit(
  phone: string,
  clientIpHash: string | null,
): Promise<ConsultRateLimitResult> {
  const sql = getSqlClient();
  const rows = (await sql`
    SELECT
      COUNT(*) FILTER (
        WHERE phone = ${phone}
          AND created_at >= NOW() - (${PHONE_COOLDOWN_MINUTES} * INTERVAL '1 minute')
      )::int AS phone_recent_count,
      COUNT(*) FILTER (
        WHERE phone = ${phone}
          AND created_at >= NOW() - INTERVAL '24 hours'
      )::int AS phone_daily_count,
      COUNT(*) FILTER (
        WHERE ${clientIpHash}::text IS NOT NULL
          AND client_ip_hash = ${clientIpHash}
          AND created_at >= NOW() - INTERVAL '1 hour'
      )::int AS ip_hourly_count
    FROM consult_requests
    WHERE created_at >= NOW() - INTERVAL '24 hours'
      AND (
        phone = ${phone}
        OR (${clientIpHash}::text IS NOT NULL AND client_ip_hash = ${clientIpHash})
      )
  `) as RateLimitCountsRow[];

  const counts = rows[0] ?? {
    phone_recent_count: 0,
    phone_daily_count: 0,
    ip_hourly_count: 0,
  };
  return evaluateConsultRateLimit(counts);
}

/** Inserts a consult request into Neon Postgres before attempting Zalo/Telegram delivery. */
export async function saveConsultRequest(
  input: SaveConsultRecordInput,
): Promise<number> {
  const sql = getSqlClient();
  const rows = (await sql`
    INSERT INTO consult_requests (
      name,
      phone,
      items,
      consent,
      client_ip_hash,
      notification_channel,
      notification_status
    )
    VALUES (
      ${input.name},
      ${input.phone},
      ${JSON.stringify(input.items)}::jsonb,
      TRUE,
      ${input.clientIpHash},
      ${input.notificationChannel},
      'pending'
    )
    RETURNING id
  `) as Array<{ id: string | number }>;

  const inserted = rows[0];
  if (!inserted) {
    throw new Error("Failed to save consult request");
  }
  return Number(inserted.id);
}

/** Marks a saved consult request as delivered to the shop's notification channel. */
export async function markConsultNotificationSent(id: number): Promise<void> {
  const sql = getSqlClient();
  await sql`
    UPDATE consult_requests
    SET notification_status = 'sent',
        notified_at = NOW(),
        notification_error = NULL
    WHERE id = ${id}
  `;
}

/** Records a notification delivery failure while keeping the visitor's consult request safely stored. */
export async function markConsultNotificationFailed(
  id: number,
  errorMessage: string,
): Promise<void> {
  const sql = getSqlClient();
  const truncatedError = errorMessage.slice(0, MAX_ERROR_MESSAGE_LENGTH);
  await sql`
    UPDATE consult_requests
    SET notification_status = 'failed',
        notification_error = ${truncatedError}
    WHERE id = ${id}
  `;
}
