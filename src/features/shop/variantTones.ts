// No imports in this file: the product sheet parser loads it directly with Node.

/**
 * Colors a variant button can take, written as the third part of a `variants` cell
 * ("men | Nam | blue"). Variants without a tone use the default dark style.
 */
export const VARIANT_TONE_IDS = ["blue", "pink"] as const;

export type VariantTone = (typeof VARIANT_TONE_IDS)[number];
