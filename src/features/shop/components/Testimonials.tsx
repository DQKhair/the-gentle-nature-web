"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { Review } from "../content";
import { useAutoplay } from "../hooks/useAutoplay";
import { SPRING_SNAPPY, SPRING_SOFT } from "../motion";
import { Dots } from "./Dots";
import { FacebookLink } from "./FacebookLink";
import { SectionHeading } from "./SectionHeading";

const AUTOPLAY_MS = 5000;
/** How many cards of the deck are visible: the active one plus the ones peeking behind it. */
const VISIBLE_CARDS = 3;
const AVATAR_COLORS = ["#7fb77e", "#f2a65a", "#6cc4c4", "#e58fa8", "#9a8cd8"];

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(-2)
    .join("")
    .toUpperCase();

const arrowClass =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-lg text-ink shadow-sm transition hover:bg-ink hover:text-white";

export function Testimonials({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  const { index, go } = useAutoplay(reviews.length, AUTOPLAY_MS, paused);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-br from-[#e4f1df] via-cream to-[#fdf0dc] py-20 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="blob top-[-10%] right-[-6%] h-80 w-80 bg-white/60" />
      <div aria-hidden="true" className="blob bottom-[-15%] left-[-8%] h-72 w-72 bg-leaf/10 [animation-delay:-5s]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <span className="text-xs font-semibold tracking-widest text-leaf uppercase">Đánh giá</span>
          <div className="mt-2">
            <SectionHeading
              align="left"
              title="Khách hàng nói gì"
              subtitle="Những đề xuất khách hàng dành cho Tiệm Mộc Lành trên Facebook."
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" aria-label="Đánh giá trước" onClick={() => go(index - 1)} className={arrowClass}>
              ‹
            </button>
            <button type="button" aria-label="Đánh giá sau" onClick={() => go(index + 1)} className={arrowClass}>
              ›
            </button>
            <Dots count={reviews.length} active={index} label="Đánh giá" onSelect={go} className="ml-2" />
          </div>
          <FacebookLink variant="pill" className="mt-8 bg-[#1877f2] text-white shadow-md hover:shadow-lg" />
        </div>

        <div className="relative mx-auto h-[320px] w-full max-w-xl sm:h-[290px]">
          {reviews.map((review, i) => {
            const offset = (i - index + reviews.length) % reviews.length;
            const isActive = offset === 0;
            const isVisible = offset < VISIBLE_CARDS;
            return (
              <motion.figure
                key={review.name}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isVisible ? 1 - offset * 0.3 : 0,
                  y: offset * 16,
                  scale: 1 - offset * 0.05,
                  rotate: isActive ? 0 : offset % 2 === 1 ? 2.5 : -2.5,
                }}
                transition={SPRING_SOFT}
                style={{ zIndex: reviews.length - offset, pointerEvents: isActive ? "auto" : "none" }}
                className="absolute inset-x-0 top-0 flex h-[280px] flex-col rounded-3xl bg-white p-7 shadow-xl sm:h-[250px] md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute top-3 right-6 text-7xl leading-none text-leaf/15 select-none"
                >
                  “
                </span>
                <p className="text-sm font-semibold text-[#1877f2]">
                  Đề xuất Tiệm Mộc Lành trên Facebook
                </p>
                <blockquote className="mt-3 flex-1 overflow-y-auto text-base leading-relaxed text-ink">
                  “{review.text}”
                </blockquote>
                {review.sourceUrl && (
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-xs font-semibold text-brand underline underline-offset-2"
                  >
                    Xem đánh giá gốc trên Facebook
                  </a>
                )}
                <figcaption className="mt-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  >
                    {initialsOf(review.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{review.name}</span>
                    {review.tag && (
                      <span className="block text-sm text-muted">Đã dùng {review.tag.toLowerCase()}</span>
                    )}
                  </span>
                  {review.tag && (
                    <motion.span
                      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 8 }}
                      transition={SPRING_SNAPPY}
                      className="ml-auto hidden rounded-full bg-cream px-3 py-1 text-xs font-semibold text-brand sm:inline-block"
                    >
                      {review.tag}
                    </motion.span>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}