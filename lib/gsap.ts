"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/** Desktop pinned scenes run only above this width and without reduced motion. */
export const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
