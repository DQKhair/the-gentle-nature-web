import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPrerenderSlugs,
  getProductBySlug,
  getProducts,
} from "@/features/shop/api/products";
import { Breadcrumbs } from "@/features/shop/components/Breadcrumbs";
import { JsonLd } from "@/features/shop/components/JsonLd";
import { ProductBenefits } from "@/features/shop/components/ProductBenefits";
import { ProductDetails } from "@/features/shop/components/ProductDetails";
import { ProductGallery } from "@/features/shop/components/ProductGallery";
import { ProductInfo } from "@/features/shop/components/ProductInfo";
import { RelatedProducts } from "@/features/shop/components/RelatedProducts";
import { Reveal } from "@/features/shop/components/Reveal";
import {
  getCategory,
  getPrimaryImage,
  getRelatedProducts,
  productHref,
} from "@/features/shop/products";
import { buildProductJsonLd } from "@/features/shop/seo";

/** Products known at build time are prerendered; products added later in the admin render on first visit. */
export async function generateStaticParams() {
  return (await getPrerenderSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  const url = productHref(product);
  const image = getPrimaryImage(product);
  const images = image
    ? [{ url: image.src, width: 1200, height: 1200, alt: image.alt }]
    : undefined;
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.summary,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.summary,
      images,
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);
  if (!product) notFound();

  const category = getCategory(product.category);

  return (
    <main className="pb-24 md:pb-0">
      <JsonLd data={buildProductJsonLd(product)} />
      <div className="mx-auto max-w-6xl px-5 pt-6">
        <Breadcrumbs
          items={[
            { label: "Trang chủ", href: "/" },
            { label: category.name, href: "/#products" },
            { label: product.name },
          ]}
        />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-8 md:grid-cols-2 md:items-start md:gap-12">
        <Reveal direction="right" className="md:sticky md:top-28">
          <ProductGallery product={product} />
        </Reveal>
        <Reveal direction="left" delay={120}>
          <ProductInfo product={product} />
        </Reveal>
      </div>
      <ProductDetails product={product} />
      <ProductBenefits benefits={product.benefits} />
      <RelatedProducts products={getRelatedProducts(products, product)} />
    </main>
  );
}
