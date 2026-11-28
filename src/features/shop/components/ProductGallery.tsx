"use client";

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import Image from "next/image";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { EASE_OUT_EXPO } from "../motion";
import { PRODUCT_IMAGE_QUALITY, type Product } from "../products";
import { ProductThumbnail } from "./ProductThumbnail";

const SWIPE_DISTANCE_PX = 60;
const SWIPE_VELOCITY = 400;
const ZOOM_SCALE = 1.8;
const MAIN_SIZES = "(min-width: 1152px) 540px, (min-width: 768px) 46vw, 100vw";
const THUMB_SIZES = "80px";

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -40 }),
};

const arrowClass =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-lg text-ink shadow transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-brand";

/** Main photo with swipe, arrow keys, hover zoom on desktop and a thumbnail strip. */
export function ProductGallery({ product }: { product: Product }) {
  const { images } = product;
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const [zoomOrigin, setZoomOrigin] = useState<string | null>(null);

  if (images.length === 0) {
    return (
      <div className="relative aspect-square overflow-hidden rounded-[2rem]">
        <ProductThumbnail product={product} sizes={MAIN_SIZES} />
      </div>
    );
  }

  const image = images[index];
  const hasMany = images.length > 1;

  const goTo = (target: number) => {
    const next = (target + images.length) % images.length;
    setIndex([next, target > index ? 1 : -1]);
    setZoomOrigin(null);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE_PX || info.velocity.x < -SWIPE_VELOCITY)
      goTo(index + 1);
    else if (
      info.offset.x > SWIPE_DISTANCE_PX ||
      info.velocity.x > SWIPE_VELOCITY
    )
      goTo(index - 1);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    else if (e.key === "ArrowLeft") goTo(index - 1);
    else return;
    e.preventDefault();
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <div
        role="group"
        aria-roledescription="Thư viện ảnh"
        aria-label={`Ảnh ${product.name}, ${index + 1} trên ${images.length}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setZoomOrigin(null)}
        className="relative aspect-square overflow-hidden rounded-[2rem] bg-cream shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={image.src}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            drag={hasMany ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-zoom-in touch-pan-y"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={MAIN_SIZES}
              quality={PRODUCT_IMAGE_QUALITY}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              draggable={false}
              style={{
                transformOrigin: zoomOrigin ?? "center",
                transform: zoomOrigin ? `scale(${ZOOM_SCALE})` : undefined,
              }}
              className="object-cover transition-transform duration-300 ease-out select-none"
            />
          </motion.div>
        </AnimatePresence>

        {hasMany && (
          <>
            <button
              type="button"
              aria-label="Ảnh trước"
              onClick={() => goTo(index - 1)}
              className={`${arrowClass} left-3`}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Ảnh sau"
              onClick={() => goTo(index + 1)}
              className={`${arrowClass} right-3`}
            >
              ›
            </button>
            <span className="absolute right-4 bottom-4 z-10 rounded-full bg-ink/75 px-3 py-1 text-xs text-white">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMany && (
        <ul
          className="mt-4 flex gap-3 overflow-x-auto pb-1"
          aria-label="Chọn ảnh"
        >
          {images.map((thumb, i) => (
            <li key={thumb.src} className="shrink-0">
              <button
                type="button"
                aria-label={`Xem ảnh ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`relative block h-16 w-16 cursor-pointer overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-20 ${
                  i === index
                    ? "border-brand"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  sizes={THUMB_SIZES}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
