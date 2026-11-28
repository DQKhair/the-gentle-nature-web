import { createElement } from "react";
import { vi } from "vitest";

// next/image needs the Next.js loader. Tests render a plain <img> instead.
vi.mock("next/image", () => ({
  default: ({ src, alt, width, height, className }: Record<string, unknown>) =>
    createElement("img", {
      src: typeof src === "string" ? src : (src as { src: string }).src,
      alt,
      width,
      height,
      className,
    }),
}));

// jsdom has no IntersectionObserver. This stub reports every element as visible.
class VisibleObserver {
  constructor(private callback: IntersectionObserverCallback) {}
  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as never,
    );
  }
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

globalThis.IntersectionObserver =
  VisibleObserver as unknown as typeof IntersectionObserver;

// jsdom does not implement element scrolling.
if (!Element.prototype.scrollTo) Element.prototype.scrollTo = () => {};
if (!Element.prototype.scrollIntoView)
  Element.prototype.scrollIntoView = () => {};
