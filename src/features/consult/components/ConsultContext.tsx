"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Product, ProductVariant } from "@/features/shop/products";

/** A product the visitor asks about, with the variant picked on the product page if any. */
export type ConsultSelection = { product: Product; variant?: ProductVariant };

type ConsultValue = {
  selections: ConsultSelection[];
  isOpen: boolean;
  openConsult: (selections: ConsultSelection[]) => void;
  closeConsult: () => void;
};

const ConsultContext = createContext<ConsultValue | null>(null);

/** Holds which products the consult dialog is about and whether it is open. */
export function ConsultProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<ConsultSelection[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openConsult = (next: ConsultSelection[]) => {
    setSelections(next);
    setIsOpen(true);
  };

  return (
    <ConsultContext
      value={{
        selections,
        isOpen,
        openConsult,
        closeConsult: () => setIsOpen(false),
      }}
    >
      {children}
    </ConsultContext>
  );
}

export function useConsult() {
  const value = useContext(ConsultContext);
  if (!value) throw new Error("useConsult must be used inside ConsultProvider");
  return value;
}
