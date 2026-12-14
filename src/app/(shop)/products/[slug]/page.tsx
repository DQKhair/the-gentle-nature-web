import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/features/shop/api/products";
import { Breadcrumbs } from "@/features/shop/components/Breadcrumbs";
import { JsonLd } from "@/features/shop/components/JsonLd";
import { ProductBenefits } from "@/features/shop/components/ProductBenefits";
import { ProductDetails } from "@/features/shop/components/ProductDetails";
import { ProductFaq } from "@/features/shop/components/ProductFaq";
import { ProductGallery } from "@/features/shop/components/ProductGallery";
import { ProductInfo } from "@/features/shop/components/ProductInfo";
import { RelatedProducts } from "@/features/shop/components/RelatedProducts";
import { Reveal } from "@/features/shop/components/Reveal";
import {
  getCategory,
  getRelatedProducts,
  productHref,
} from "@/features/shop/products";
import { buildProductJsonLd } from "@/features/shop/seo";
import { getShareImage } from "@/features/shop/shareImage";

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  const url = productHref(product);
  const title = `${product.name} - ${product.size}`;
  const image = getShareImage(product);
  const images = image && [image];
  return {
    title,
    description: product.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description: product.summary,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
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
    <main className="overflow-x-clip pb-24 md:pb-0">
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
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-8 md:grid-cols-2 md:items-start md:gap-12">
        <Reveal direction="right" className="md:sticky md:top-28">
          <ProductGallery product={product} />
        </Reveal>
        <Reveal direction="left" delay={120}>
          <ProductInfo product={product} />
        </Reveal>
      </div>
      <ProductDetails product={product} />
      <ProductFaq faqs={product.faqs} />
      <ProductBenefits benefits={product.benefits} />
      <RelatedProducts products={getRelatedProducts(products, product)} />
    </main>
  );
}
