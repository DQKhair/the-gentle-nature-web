"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { SPRING_SNAPPY } from "../motion";
import {
  categories,
  filterProducts,
  type CategoryFilter,
  type Product,
} from "../products";
import { useCart } from "./CartContext";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

const filters: { id: CategoryFilter; name: string }[] = [
  { id: "all", name: "Tất cả" },
  ...categories,
];

export function ProductGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState<CategoryFilter>("all");
  const { add } = useCart();

  return (
    <section id="products" className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Sản phẩm nổi bật" />
        <div
          role="group"
          aria-label="Lọc theo danh mục"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {filters.map(({ id, name }) => {
            const isSelected = active === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActive(id)}
                className={`relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-white"
                    : "bg-white text-muted hover:bg-ink/10 hover:text-ink"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-filter-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-ink shadow-sm"
                  />
                )}
                <span className="relative z-10">{name}</span>
              </button>
            );
          })}
        </div>
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4"
        >
          {filterProducts(products, active).map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onAdd={add}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
