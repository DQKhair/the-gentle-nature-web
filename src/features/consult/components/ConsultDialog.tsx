"use client";

import { AnimatePresence } from "motion/react";
import { ConsultForm } from "./ConsultForm";
import { useConsult } from "./ConsultContext";

/** Popup form where the visitor leaves a phone number to be advised about the chosen products. */
export function ConsultDialog() {
  const { isOpen, selections } = useConsult();
  return (
    <AnimatePresence>
      {isOpen && <ConsultForm selections={selections} />}
    </AnimatePresence>
  );
}
