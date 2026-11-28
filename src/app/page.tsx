import { CartProvider } from "@/features/shop/components/CartContext";
import { Categories } from "@/features/shop/components/Categories";
import { Footer } from "@/features/shop/components/Footer";
import { Header } from "@/features/shop/components/Header";
import { HeroSlider } from "@/features/shop/components/HeroSlider";
import { Marquee } from "@/features/shop/components/Marquee";
import { MotionProvider } from "@/features/shop/components/MotionProvider";
import { ProductGrid } from "@/features/shop/components/ProductGrid";
import { Promo } from "@/features/shop/components/Promo";
import { Testimonials } from "@/features/shop/components/Testimonials";
import { buildStoreJsonLd, serializeJsonLd } from "@/features/shop/seo";

export default function Home() {
  return (
    <MotionProvider>
      <CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStoreJsonLd()) }}
        />
        <Header />
        <main>
          <HeroSlider />
          <Marquee />
          <Categories />
          <ProductGrid />
          <Promo />
          <Testimonials />
        </main>
        <Footer />
      </CartProvider>
    </MotionProvider>
  );
}
