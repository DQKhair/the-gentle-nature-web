"use client";

import { useState } from "react";
import { heroSlides } from "../content";
import { useAutoplay } from "../hooks/useAutoplay";
import { Bottle } from "./Bottle";
import { buttonClass } from "./Button";
import { Dots } from "./Dots";

const AUTOPLAY_MS = 5500;

const arrowClass =
  "absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white/80 text-lg shadow transition hover:scale-110 md:block";

export function HeroSlider() {
  const [paused, setPaused] = useState(false);
  const { index, go } = useAutoplay(heroSlides.length, AUTOPLAY_MS, paused);

  return (
    <section
      aria-label="Sản phẩm nổi bật"
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {heroSlides.map((slide, i) => {
          const isActive = i === index;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.title}
              data-testid="hero-slide"
              aria-hidden={!isActive}
              className={`relative min-w-full bg-gradient-to-br ${slide.gradient}`}
            >
              <div className="blob top-[10%] left-[-8%] h-72 w-72 bg-white/60" />
              <div className="blob right-[5%] bottom-[-10%] h-96 w-96 bg-white/40 [animation-delay:-4s]" />
              <div className="mx-auto grid min-h-[560px] max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-2">
                <div className={isActive ? "slide-text" : ""}>
                  <span className="inline-block rounded-full bg-white/80 px-4 py-1 text-xs font-semibold tracking-widest text-leaf uppercase">
                    {slide.tag}
                  </span>
                  <Heading className="font-display mt-5 text-4xl leading-tight font-semibold text-ink md:text-6xl">
                    {slide.title}
                  </Heading>
                  <p className="mt-5 max-w-md text-base text-muted">{slide.text}</p>
                  <a href="#san-pham" tabIndex={isActive ? 0 : -1} className={`${buttonClass("dark")} mt-8`}>
                    {slide.cta}
                  </a>
                </div>
                <div className="flex h-80 items-end justify-center gap-2 md:h-[420px]">
                  {slide.items.map((item, k) => (
                    <Bottle
                      key={k}
                      shape={item.shape}
                      color={item.color}
                      className="float h-[85%] drop-shadow-2xl"
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button aria-label="Slide trước" onClick={() => go(index - 1)} className={`${arrowClass} left-4`}>
        ‹
      </button>
      <button aria-label="Slide sau" onClick={() => go(index + 1)} className={`${arrowClass} right-4`}>
        ›
      </button>
      <Dots
        count={heroSlides.length}
        active={index}
        label="Chuyển tới slide"
        onSelect={go}
        className="absolute bottom-5 left-1/2 -translate-x-1/2"
      />
    </section>
  );
}
