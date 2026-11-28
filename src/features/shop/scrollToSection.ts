import type { MouseEvent } from "react";

const isPlainLeftClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

/**
 * Click handler for links to a section of the current page ("/#products" while on "/").
 * Next.js does not scroll when the URL already ends with the same hash, and the unused hash
 * then blocks the scroll-to-top of the next page. Scrolling here keeps the router out of it.
 * Links to another page are left to Next.js.
 */
export function scrollToSectionOnClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || !isPlainLeftClick(event)) return;
  const url = new URL(event.currentTarget.href);
  if (!url.hash || url.pathname !== window.location.pathname) return;
  const section = document.getElementById(
    decodeURIComponent(url.hash.slice(1)),
  );
  if (!section) return;

  event.preventDefault();
  section.scrollIntoView();
  if (window.location.hash !== url.hash)
    window.history.pushState(null, "", url.hash);
}
