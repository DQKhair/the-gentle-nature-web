import type { MetadataRoute } from "next";
import { getProducts } from "@/features/shop/api/products";
import { productHref } from "@/features/shop/products";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    ...products.map((product) => ({
      url: new URL(productHref(product), siteConfig.url).toString(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
