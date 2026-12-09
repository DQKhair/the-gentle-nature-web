"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { skinCareComboSlugs } from "../content";
import { SPRING_SNAPPY } from "../motion";
import { scrollToSectionOnClick } from "../scrollToSection";
import { pickProductsBySlug, productHref, type Product } from "../products";
import { buttonClass } from "./Button";
import { CanvasBag } from "./CanvasBag";
import { ProductThumbnail } from "./ProductThumbnail";
import { Reveal } from "./Reveal";

const MotionLink = motion.create(Link);
const PHOTO_SIZES = "(min-width: 768px) 170px, 42vw";

export function Promo({ products }: { products: Product[] }) {
  const comboProducts = pickProductsBySlug(products, skinCareComboSlugs);
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={ref} id="offers" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal direction="scale">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink to-leaf px-8 py-14 text-white shadow-xl md:px-16">
          <div
            className="blob top-[-20%] right-[-5%] h-80 w-80 bg-white/10"
            aria-hidden="true"
          />
          <div
            className="blob bottom-[-25%] left-[-10%] h-64 w-64 bg-sun/15 [animation-delay:-6s]"
            aria-hidden="true"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="text-xs tracking-widest text-sun uppercase">
                Combo sạch da
              </span>
              <h2 className="font-display mt-3 text-3xl font-semibold md:text-5xl">
                Tặng túi vải canvas khi mua trọn bộ chăm da
              </h2>
              <p className="mt-4 max-w-md text-white/80">
                Sữa rửa mặt, tẩy tế bào chết, kem chấm mụn và chống nắng.
              </p>
              <div className="mt-6 flex max-w-md items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/25 backdrop-blur-sm">
                <CanvasBag className="w-16 shrink-0 md:w-20" />
                <div className="leading-snug">
                  <span className="text-[11px] font-bold tracking-widest text-sun uppercase">
                    Quà tặng kèm
                  </span>
                  <p className="mt-1 font-semibold">Túi vải canvas</p>
                  <p className="text-sm text-white/75">
                    Dành cho khách mua trọn bộ chăm da.
                  </p>
                </div>
              </div>
              <MotionLink
                href="/#products"
                onClick={scrollToSectionOnClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                className={`${buttonClass("sun", "px-8 py-3.5")} mt-6`}
              >
                Xem sản phẩm
              </MotionLink>
            </div>
            <div className="relative mx-auto w-full max-w-sm pb-6">
              <ul className="mx-auto grid w-full max-w-sm grid-cols-2 gap-3 md:gap-4">
                {comboProducts.map((product, i) => (
                  <motion.li
                    key={product.id}
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { y: i % 2 === 0 ? leftColumnY : rightColumnY }
                    }
                    className={i % 2 === 1 ? "mt-6" : ""}
                  >
                    <Link
                      href={productHref(product)}
                      aria-label={product.name}
                      className="group relative block aspect-square overflow-hidden rounded-2xl shadow-xl ring-2 ring-white/40 transition hover:ring-sun"
                    >
                      <ProductThumbnail
                        product={product}
                        sizes={PHOTO_SIZES}
                        imageClassName="transition duration-500 ease-out group-hover:scale-110"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
