"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product, ProductVariant } from "../products";

const TOAST_MS = 2200;

/** A saved product with the variant the visitor picked, if the product has variants. */
export type FavoriteItem = { product: Product; variant?: ProductVariant };

type FavoritesValue = {
  favorites: FavoriteItem[];
  count: number;
  isOpen: boolean;
  toast: string | null;
  isFavorite: (product: Product) => boolean;
  toggleFavorite: (product: Product, variant?: ProductVariant) => void;
  changeFavoriteVariant: (product: Product, variant: ProductVariant) => void;
  removeFavorite: (product: Product) => void;
  openFavorites: () => void;
  closeFavorites: () => void;
};

const FavoritesContext = createContext<FavoritesValue | null>(null);

/** Holds the products the visitor saved to the favorites collection while browsing. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const isFavorite = (product: Product) =>
    favorites.some((item) => item.product.id === product.id);

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const removeFavorite = (product: Product) =>
    setFavorites((previous) =>
      previous.filter((item) => item.product.id !== product.id),
    );

  const changeFavoriteVariant = (product: Product, variant: ProductVariant) =>
    setFavorites((previous) =>
      previous.map((item) =>
        item.product.id === product.id ? { ...item, variant } : item,
      ),
    );

  const toggleFavorite = (product: Product, variant?: ProductVariant) => {
    if (isFavorite(product)) {
      removeFavorite(product);
      return;
    }
    setFavorites((previous) => [
      ...previous,
      { product, variant: variant ?? product.variants[0] },
    ]);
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
        changeFavoriteVariant,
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
