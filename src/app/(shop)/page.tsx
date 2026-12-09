import { getProducts } from "@/features/shop/api/products";
import { Categories } from "@/features/shop/components/Categories";
import { HeroSlider } from "@/features/shop/components/HeroSlider";
import { JsonLd } from "@/features/shop/components/JsonLd";
import { Marquee } from "@/features/shop/components/Marquee";
import { ProductGrid } from "@/features/shop/components/ProductGrid";
import { Promo } from "@/features/shop/components/Promo";
import { Testimonials } from "@/features/shop/components/Testimonials";
import { reviews } from "@/features/shop/content";
import { buildStoreJsonLd } from "@/features/shop/seo";

export default async function Home() {
  const products = await getProducts();
  return (
    <>
      <JsonLd data={buildStoreJsonLd(products)} />
      <main>
        <HeroSlider products={products} />
        <Marquee />
        <Categories products={products} />
        <ProductGrid products={products} />
        <Promo products={products} />
        {reviews.length > 0 && <Testimonials reviews={reviews} />}
      </main>
    </>
  );
}
