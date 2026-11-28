"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToSectionOnClick } from "../scrollToSection";

/** `next/link` for "/#section" targets: scrolls on every click, also when the hash is already in the URL. */
export function SectionLink({
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    scrollToSectionOnClick(event);
  };
  return <Link {...props} onClick={handleClick} />;
}
