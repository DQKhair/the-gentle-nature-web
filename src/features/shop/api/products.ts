import catalog from "@/data/products.json";
import type { Product } from "../products";

/*
 * Product data access. Every page and route handler reads products through these functions only.
 *
 * Today the data comes from src/data/products.json, generated from data/products.xlsx
 * (`npm run data:build`). When the NestJS backend is ready, replace the body of `request`
 * with a fetch call, for example:
 *
 *   const res = await fetch(`${process.env.API_URL}${path}`, { next: { revalidate: 300 } });
 *   if (!res.ok) throw new Error(`API ${path} failed with ${res.status}`);
 *   return res.json();
 *
 * Callers do not need to change because the functions are already async.
 */
const products = catalog.products as Product[];

async function request<T>(resolve: () => T): Promise<T> {
  return resolve();
}

export const getProducts = () => request(() => products);

export const getProductBySlug = (slug: string) =>
  request(() => products.find((product) => product.slug === slug) ?? null);
