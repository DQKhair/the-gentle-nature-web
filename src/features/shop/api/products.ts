import {
  ApiError,
  ApiUnavailableError,
  fetchApi,
  isBuildPhase,
  renderWithApi,
} from "@/lib/api";
import { CATALOG_REVALIDATE_SECONDS, PRODUCTS_TAG } from "@/lib/cacheTags";
import type { Product } from "../products";

/*
 * Product data access. Every page reads products through these functions only.
 * The data comes from the NestJS API; responses are cached and tagged so admin changes expire them.
 */
const catalogCache = {
  next: { tags: [PRODUCTS_TAG], revalidate: CATALOG_REVALIDATE_SECONDS },
};

const NOT_FOUND = 404;

const fetchProducts = async () =>
  (await fetchApi<{ products: Product[] }>("/api/products", catalogCache)).products;

export const getProducts = (): Promise<Product[]> => renderWithApi(fetchProducts);

/** The product, or null when no product has this slug. */
export const getProductBySlug = (slug: string): Promise<Product | null> =>
  renderWithApi(async () => {
    try {
      const { product } = await fetchApi<{ product: Product }>(
        `/api/products/${encodeURIComponent(slug)}`,
        catalogCache,
      );
      return product;
    } catch (error) {
      if (error instanceof ApiError && error.status === NOT_FOUND) return null;
      throw error;
    }
  });

/**
 * Slugs to prerender at build time. When the API is not reachable during the build, none:
 * every product page then renders on its first visit.
 */
export async function getPrerenderSlugs(): Promise<string[]> {
  try {
    return (await fetchProducts()).map(({ slug }) => slug);
  } catch (error) {
    if (error instanceof ApiUnavailableError && isBuildPhase()) return [];
    throw error;
  }
}
