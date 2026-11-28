"use client";

import { reviews } from "../content";
import { useAutoplay } from "../hooks/useAutoplay";
import { Dots } from "./Dots";
import { SectionHeading } from "./SectionHeading";

const AUTOPLAY_MS = 4500;

export function Testimonials() {
  const { index, go } = useAutoplay(reviews.length, AUTOPLAY_MS);

  return (
    <section id="danh-gia" className="bg-cream py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading title="Khách hàng nói gì" />
        <div className="relative mt-10 h-56 md:h-48">
          {reviews.map((review, i) => (
            <figure
              key={review.name}
              aria-hidden={i !== index}
              className={`absolute inset-0 rounded-3xl bg-white p-8 text-center shadow-lg transition-all duration-700 ${
                i === index
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-6 scale-95 opacity-0"
              }`}
            >
              <div aria-label="5 trên 5 sao" className="text-gold">★★★★★</div>
              <blockquote className="mt-3 text-ink">“{review.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                {review.name} · {review.tag}
              </figcaption>
            </figure>
          ))}
        </div>
        <Dots count={reviews.length} active={index} label="Đánh giá" onSelect={go} className="mt-6" />
      </div>
    </section>
  );
}
