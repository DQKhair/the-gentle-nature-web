"use client";

import { buttonClass } from "@/features/shop/components/Button";
import { useConsult, type ConsultSelection } from "./ConsultContext";

type Props = {
  selections: ConsultSelection[];
  variant?: "dark" | "sun";
  /** Layout and size classes, replacing the default button size. */
  className?: string;
  label?: string;
};

/** The "Cần tư vấn" call to action. It opens the consult form with the given products filled in. */
export function ConsultButton({
  selections,
  variant = "dark",
  className = "px-6 py-3",
  label = "Cần tư vấn",
}: Props) {
  const { openConsult } = useConsult();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openConsult(selections)}
      className={buttonClass(variant, `cursor-pointer text-center ${className}`)}
    >
      {label}
    </button>
  );
}
