"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

const TOAST_MS = 2200;

type CartValue = { count: number; toast: string | null; add: (name: string) => void };

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const add = (name: string) => {
    setCount((c) => c + 1);
    setToast(name);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  return <CartContext value={{ count, toast, add }}>{children}</CartContext>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
