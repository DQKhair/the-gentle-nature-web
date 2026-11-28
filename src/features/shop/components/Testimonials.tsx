"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { reviews } from "../content";
import { useAutoplay } from "../hooks/useAutoplay";
import { SPRING_SOFT } from "../motion";
import { Dots } from "./Dots";
import { SectionHeading } from "./SectionHeading";

const AUTOPLAY_MS = 4500;

export function Testimonials() {
  const [paused, setPaused] = useState(false);
  const { index, go } = useAutoplay(reviews.length, AUTOPLAY_MS, paused);

  return (
    <section
      id="danh-gia"
      className="bg-cream py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading title="Khách hàng nói gì" />
        <div className="relative mt-10 h-60 md:h-52">
          {reviews.map((review, i) => {
            const isActive = i === index;
            return (
              <motion.figure
                key={review.name}
                aria-hidden={!isActive}
                initial={false}
                animate={
                  isActive
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                    : { opacity: 0, y: 24, scale: 0.94, rotate: i < index ? -1.5 : 1.5 }
                }
                transition={SPRING_SOFT}
                style={{ pointerEvents: isActive ? "auto" : "none" }}
                className="absolute inset-0 flex flex-col justify-center rounded-3xl bg-white p-8 text-center shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute top-4 left-6 text-5xl leading-none text-leaf/15 select-none"
                >
                  “
                </span>
                <div aria-label="5 trên 5 sao" className="text-gold">
                  ★★★★★
                </div>
                <blockquote className="mt-3 text-ink">“{review.text}”</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  {review.name} · {review.tag}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
        <Dots count={reviews.length} active={index} label="Đánh giá" onSelect={go} className="mt-6" />
      </div>
    </section>
  );
}
