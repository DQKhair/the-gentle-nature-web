import { siteConfig } from "@/lib/site";
import { getCategory, products, type Product } from "./products";

const productSchema = (product: Product, position: number) => ({
  "@type": "ListItem",
  position,
  item: {
    "@type": "Product",
    name: product.name,
    category: getCategory(product.category).name,
    description: `${product.name}. ${product.note}.`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: siteConfig.currency,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/#san-pham`,
    },
  },
});

export function buildStoreJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.name,
        alternateName: siteConfig.localName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon.png`,
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "vi-VN",
      },
      {
        "@type": "ItemList",
        name: "Sản phẩm nổi bật",
        itemListElement: products.map((product, i) => productSchema(product, i + 1)),
      },
    ],
  };
}

/** Serializes JSON-LD for a script tag. `<` is escaped so content can never close the tag. */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replaceAll("<", "\\u003c");
