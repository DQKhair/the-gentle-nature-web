"use client";

import { useState } from "react";
import { categories, filterProducts, type CategoryId } from "../products";
import { useCart } from "./CartContext";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

type Filter = CategoryId | "all";

const filters: { id: Filter; name: string }[] = [{ id: "all", name: "Tất cả" }, ...categories];

export function ProductGrid() {
  const [active, setActive] = useState<Filter>("all");
  const { add } = useCart();

  return (
    <section id="san-pham" className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Sản phẩm nổi bật" />
        <div role="group" aria-label="Lọc theo danh mục" className="mt-8 flex flex-wrap justify-center gap-2">
          {filters.map(({ id, name }) => (
            <button
              key={id}
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                active === id ? "bg-ink text-white" : "bg-white text-muted hover:bg-ink/10"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div key={active} className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {filterProducts(active).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} onAdd={add} />
          ))}
        </div>
      </div>
    </section>
  );
}
