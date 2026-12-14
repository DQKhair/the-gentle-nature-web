import { siteConfig } from "@/lib/site";
import { getCategory, productHref, type Product } from "./products";

const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

const productSchema = (product: Product) => ({
  "@type": "Product",
  name: product.name,
  description: product.summary,
  category: getCategory(product.category).name,
  url: absoluteUrl(productHref(product)),
  image: product.images.map((image) => absoluteUrl(image.src)),
  ...(product.origin && { countryOfOrigin: product.origin }),
  offers: {
    "@type": "Offer",
    price: product.price,
    priceCurrency: siteConfig.currency,
    availability: product.inStock
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    url: absoluteUrl(productHref(product)),
  },
});

const faqSchema = (product: Product) => ({
  "@type": "FAQPage",
  mainEntity: product.faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export function buildStoreJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.localName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: absoluteUrl("/icon.png"),
        ...(siteConfig.facebookUrl && { sameAs: [siteConfig.facebookUrl] }),
      },
      {
        "@type": "WebSite",
        name: siteConfig.localName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "vi-VN",
      },
      {
        "@type": "ItemList",
        name: "Sản phẩm nổi bật",
        itemListElement: products.map((product, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(productHref(product)),
          name: product.name,
        })),
      },
    ],
  };
}

export function buildProductJsonLd(product: Product) {
  const category = getCategory(product.category);
  return {
    "@context": "https://schema.org",
    "@graph": [
      productSchema(product),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.name,
            item: absoluteUrl("/#products"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: absoluteUrl(productHref(product)),
          },
        ],
      },
      ...(product.faqs.length > 0 ? [faqSchema(product)] : []),
    ],
  };
}

/** Serializes JSON-LD for a script tag. `<` is escaped so content can never close the tag. */
export const serializeJsonLd = (data: object) =>
  JSON.stringify(data).replaceAll("<", "\\u003c");
