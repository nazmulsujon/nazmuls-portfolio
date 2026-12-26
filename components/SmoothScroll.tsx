"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial (smooth) mouse-wheel scrolling. Touch devices keep native scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: true, // the offset comes from scroll-padding-top in globals.css
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    window.dispatchEvent(new Event("lenis-ready"));

    let id = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(id);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
