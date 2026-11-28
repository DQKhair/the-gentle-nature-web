// jsdom has no IntersectionObserver. This stub reports every element as visible.
class VisibleObserver {
  constructor(private callback: IntersectionObserverCallback) {}
  observe(target: Element) {
    this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as never);
  }
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

globalThis.IntersectionObserver = VisibleObserver as unknown as typeof IntersectionObserver;
