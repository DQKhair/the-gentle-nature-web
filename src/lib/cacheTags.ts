/**
 * Tags of cached API responses. Storefront reads are tagged with them, and admin actions expire them
 * (see features/admin/actions/expireStorefront.ts), so a change in the admin shows on the site at the next visit.
 */
export const PRODUCTS_TAG = "products";
export const CHAT_TOPICS_TAG = "chat-topics";

/** Fallback when a change does not go through the admin (for example a direct API call): one hour. */
export const CATALOG_REVALIDATE_SECONDS = 3600;
