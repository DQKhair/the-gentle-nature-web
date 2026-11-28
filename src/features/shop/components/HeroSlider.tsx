"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { heroSlides } from "../content";
import { useAutoplay } from "../hooks/useAutoplay";
import { EASE_OUT_EXPO, SPRING_GENTLE, SPRING_SNAPPY } from "../motion";
import { scrollToSectionOnClick } from "../scrollToSection";
import {
  getPrimaryImage,
  pickProductsBySlug,
  PRODUCT_IMAGE_QUALITY,
  productHref,
  type Product,
} from "../products";
import { buttonClass } from "./Button";
import { Dots } from "./Dots";

const AUTOPLAY_MS = 5500;
const MotionLink = motion.create(Link);

/** Position of each photo in the collage: large photo, then bottom-right, then top-right. */
const COLLAGE_LAYOUT = [
  {
    className: "top-[6%] bottom-[6%] left-[6%] z-10",
    sizes: "(min-width: 768px) 400px, 80vw",
    rotate: 0,
  },
  {
    className: "right-0 bottom-0 h-[46%] z-20",
    sizes: "(min-width: 768px) 200px, 40vw",
    rotate: 4,
  },
  {
    className: "top-0 right-[4%] h-[38%] z-0",
    sizes: "(min-width: 768px) 170px, 34vw",
    rotate: -5,
  },
] as const;

const arrowClass =
  "absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 text-lg shadow-md backdrop-blur-sm transition-colors hover:bg-white md:flex md:items-center md:justify-center";

export function HeroSlider({ products }: { products: Product[] }) {
  const slides = heroSlides.map((slide) => {
    const slideProducts = pickProductsBySlug(products, slide.productSlugs);
    const href =
      slide.href ??
      (slideProducts[0] ? productHref(slideProducts[0]) : "/#products");
    return {
      ...slide,
      href,
      products: slideProducts.slice(0, COLLAGE_LAYOUT.length),
    };
  });

  const [paused, setPaused] = useState(false);
  const { index, go } = useAutoplay(slides.length, AUTOPLAY_MS, paused);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollPhotoY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const blobX = useTransform(springX, [-1, 1], [-14, 14]);
  const blobY = useTransform(springY, [-1, 1], [-14, 14]);
  const photoX = useTransform(springX, [-1, 1], [10, -10]);
  const photoY = useTransform(springY, [-1, 1], [8, -8]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Sản phẩm nổi bật"
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        animate={{ x: `-${index * 100}%` }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="flex"
      >
        {slides.map((slide, i) => {
          const isActive = i === index;
          const HeadingTag = i === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.title}
              data-testid="hero-slide"
              aria-hidden={!isActive}
              className={`relative min-w-full bg-gradient-to-br ${slide.gradient}`}
            >
              <motion.div
                style={shouldReduceMotion ? undefined : { x: blobX, y: blobY }}
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <div className="blob top-[10%] left-[-8%] h-72 w-72 bg-white/60" />
                <div className="blob right-[5%] bottom-[-10%] h-96 w-96 bg-white/40 [animation-delay:-4s]" />
              </motion.div>

              <div className="relative mx-auto grid min-h-[560px] max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2">
                <div>
                  <motion.span
                    initial={false}
                    animate={
                      isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: isActive ? 0.08 : 0,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="inline-block rounded-full bg-white/85 px-4 py-1 text-xs font-semibold tracking-widest text-leaf uppercase shadow-xs"
                  >
                    {slide.tag}
                  </motion.span>
                  <motion.div
                    initial={false}
                    animate={
                      isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{
                      duration: 0.55,
                      delay: isActive ? 0.16 : 0,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    <HeadingTag className="font-display mt-5 text-4xl leading-tight font-semibold text-ink md:text-6xl">
                      {slide.title}
                    </HeadingTag>
                  </motion.div>
                  <motion.p
                    initial={false}
                    animate={
                      isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: isActive ? 0.24 : 0,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="mt-5 max-w-md text-base text-muted"
                  >
                    {slide.text}
                  </motion.p>
                  <motion.div
                    initial={false}
                    animate={
                      isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: isActive ? 0.3 : 0,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="mt-8 inline-block"
                  >
                    <MotionLink
                      href={slide.href}
                      onClick={scrollToSectionOnClick}
                      tabIndex={isActive ? 0 : -1}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      className={buttonClass("dark", "px-8 py-3.5")}
                    >
                      {slide.cta}
                    </MotionLink>
                  </motion.div>
                </div>

                <motion.div
                  style={shouldReduceMotion ? undefined : { y: scrollPhotoY }}
                  className="relative mx-auto h-80 w-full max-w-[440px] sm:h-96 md:h-[420px]"
                >
                  <motion.div
                    style={
                      shouldReduceMotion ? undefined : { x: photoX, y: photoY }
                    }
                    className="absolute inset-0"
                  >
                    {slide.products.map((product, k) => {
                      const image = getPrimaryImage(product);
                      if (!image) return null;
                      const layout = COLLAGE_LAYOUT[k];
                      const isLcp = i === 0 && k === 0;
                      return (
                        <motion.div
                          key={product.id}
                          initial={false}
                          animate={
                            isActive
                              ? {
                                  opacity: 1,
                                  scale: 1,
                                  y: 0,
                                  rotate: layout.rotate,
                                }
                              : { opacity: 0, scale: 0.9, y: 24, rotate: 0 }
                          }
                          transition={{
                            ...SPRING_GENTLE,
                            delay: isActive ? 0.12 + k * 0.1 : 0,
                          }}
                          className={`absolute aspect-square ${layout.className}`}
                        >
                          <div
                            className={`relative h-full w-full overflow-hidden rounded-3xl bg-white shadow-2xl ring-4 ring-white ${
                              isActive && !shouldReduceMotion ? "float" : ""
                            }`}
                            style={{ animationDelay: `${k * -1.6}s` }}
                          >
                            <Image
                              src={image.src}
                              alt={k === 0 ? image.alt : ""}
                              fill
                              sizes={layout.sizes}
                              quality={PRODUCT_IMAGE_QUALITY}
                              loading={isLcp ? "eager" : "lazy"}
                              fetchPriority={isLcp ? "high" : "auto"}
                              className="object-cover"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </motion.div>

      <motion.button
        type="button"
        aria-label="Slide trước"
        onClick={() => go(index - 1)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        transition={SPRING_SNAPPY}
        className={`${arrowClass} left-4`}
      >
        ‹
      </motion.button>
      <motion.button
        type="button"
        aria-label="Slide sau"
        onClick={() => go(index + 1)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        transition={SPRING_SNAPPY}
        className={`${arrowClass} right-4`}
      >
        ›
      </motion.button>
      <Dots
        count={slides.length}
        active={index}
        label="Chuyển tới slide"
        onSelect={go}
        className="absolute bottom-5 left-1/2 -translate-x-1/2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-1 bg-black/5"
      >
        <div
          key={index}
          style={{
            animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards`,
            animationPlayState: paused ? "paused" : "running",
          }}
          className="h-full w-full origin-left bg-ink/35"
        />
      </div>
    </section>
  );
}
