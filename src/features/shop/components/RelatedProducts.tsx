"use client";

import type { Product } from "../products";
import { useCart } from "./CartContext";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function RelatedProducts({ products }: { products: Product[] }) {
  const { add } = useCart();
  return (
    <section aria-labelledby="related-products" className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="related-products" title="Có thể bạn cũng thích" />
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onAdd={add}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
