import { revalidatePath, updateTag } from "next/cache";

/**
 * Called by admin Server Actions after a change, so visitors see it on their next page load.
 * `updateTag` expires the cached API responses. `revalidatePath` expires the prerendered pages:
 * with `next start` (Next.js 16.4) expiring a fetch tag alone kept serving the old pages, which was
 * checked with x-nextjs-cache headers before and after a save.
 */
export function expireStorefront(tag: string) {
  updateTag(tag);
  revalidatePath("/", "layout");
}
