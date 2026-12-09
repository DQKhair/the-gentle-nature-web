"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../products";

const TOAST_MS = 2200;

type FavoritesValue = {
  favorites: Product[];
  count: number;
  isOpen: boolean;
  toast: string | null;
  isFavorite: (product: Product) => boolean;
  toggleFavorite: (product: Product) => void;
  removeFavorite: (product: Product) => void;
  openFavorites: () => void;
  closeFavorites: () => void;
};

const FavoritesContext = createContext<FavoritesValue | null>(null);

/** Holds the products the visitor saved to the favorites collection while browsing. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const isFavorite = (product: Product) =>
    favorites.some(({ id }) => id === product.id);

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const removeFavorite = (product: Product) =>
    setFavorites((previous) => previous.filter(({ id }) => id !== product.id));

  const toggleFavorite = (product: Product) => {
    if (isFavorite(product)) {
      removeFavorite(product);
      return;
    }
    setFavorites((previous) => [...previous, product]);
    showToast(product.name);
  };

  return (
    <FavoritesContext
      value={{
        favorites,
        count: favorites.length,
        isOpen,
        toast,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        openFavorites: () => setIsOpen(true),
        closeFavorites: () => setIsOpen(false),
      }}
    >
      {children}
    </FavoritesContext>
  );
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value)
    throw new Error("useFavorites must be used inside FavoritesProvider");
  return value;
}
