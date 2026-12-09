import type { ProductVariant } from "../products";
import type { VariantTone } from "../variantTones";

type Props = {
  /** Used for the radio group name, so two pickers on one page stay independent. */
  productId: string;
  variants: ProductVariant[];
  selectedId: string;
  onChange: (variant: ProductVariant) => void;
  /** Spacing above the picker. */
  className?: string;
};

const PILL_BASE =
  "flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2";

/** Pill colors per tone. Variants without a tone keep the dark default. */
const TONE_CLASSES: Record<VariantTone | "default", string> = {
  default:
    "border-ink/15 bg-white text-ink hover:border-ink/40 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-ink",
  blue: "border-sky-300 bg-sky-50 text-sky-800 hover:border-sky-500 peer-checked:border-sky-600 peer-checked:bg-sky-600 peer-checked:text-white peer-focus-visible:ring-sky-500",
  pink: "border-pink-300 bg-pink-50 text-pink-700 hover:border-pink-500 peer-checked:border-pink-500 peer-checked:bg-pink-500 peer-checked:text-white peer-focus-visible:ring-pink-400",
};

/** Native radio buttons styled as pills: keyboard and screen-reader support come for free. */
export function VariantPicker({
  productId,
  variants,
  selectedId,
  onChange,
  className = "mt-6",
}: Props) {
  return (
    <fieldset className={className}>
      <legend className="text-sm font-semibold text-ink">Chọn loại</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {variants.map((variant) => (
          <label key={variant.id} className="cursor-pointer">
            <input
              type="radio"
              name={`variant-${productId}`}
              value={variant.id}
              checked={variant.id === selectedId}
              onChange={() => onChange(variant)}
              className="peer sr-only"
            />
            <span
              data-tone={variant.tone ?? "default"}
              className={`${PILL_BASE} ${TONE_CLASSES[variant.tone ?? "default"]}`}
            >
              {variant.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
