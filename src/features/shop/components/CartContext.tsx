"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { addToCartItems, getCartItemName, type CartItem } from "../cart";
import type { Product, ProductVariant } from "../products";

const TOAST_MS = 2200;

type CartValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  toast: string | null;
  add: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  updateQty: (lineId: string, delta: number) => void;
  remove: (lineId: string) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const add = (product: Product, quantity = 1, variant?: ProductVariant) => {
    setItems((prev) => addToCartItems(prev, product, quantity, variant));
    setToast(getCartItemName(product, variant));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const updateQty = (lineId: string, delta: number) => {
    setItems((prev) =>
      prev.flatMap((item) => {
        if (item.lineId !== lineId) return [item];
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? [{ ...item, quantity: nextQty }] : [];
      }),
    );
  };

  const remove = (lineId: string) => {
    setItems((prev) => prev.filter((item) => item.lineId !== lineId));
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <CartContext
      value={{
        items,
        count,
        subtotal,
        isOpen,
        toast,
        add,
        updateQty,
        remove,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
