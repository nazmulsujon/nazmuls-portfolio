"use client";

import { useEffect } from "react";

type LenisLike = { on: (event: "scroll", cb: () => void) => () => void };

/**
 * Stacking cards: every `[data-stack]` item pins near the top while the next one
 * slides over it. The covered card shrinks slightly and dims (desktop only).
 * Items that share a `data-stack` value form one stack.
 *
 * The update runs synchronously inside Lenis' scroll callback, so the transform
 * lands in the same frame as the scroll position (no one-frame lag, no jitter).
 */
export default function StackEffect() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]"));
    if (!all.length) return;

    const groups = new Map<string, HTMLElement[]>();
    all.forEach((el) => {
      const key = el.dataset.stack ?? "";
      groups.set(key, [...(groups.get(key) ?? []), el]);
    });

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const reset = (el: HTMLElement) => {
      el.style.transform = "";
      el.style.removeProperty("--p");
    };

    const update = () => {
      groups.forEach((items) => {
        items.forEach((el, i) => {
          const next = items[i + 1];
          if (!desktop.matches || reduce.matches || !next) {
            reset(el);
            return;
          }
          const top = parseFloat(getComputedStyle(el).top) || 0;
          const gap = parseFloat(getComputedStyle(el.parentElement as HTMLElement).rowGap) || 24;
          const travel = el.offsetHeight + gap;
          const raw = 1 - (next.getBoundingClientRect().top - top) / travel;
          const p = Math.max(0, Math.min(1, raw));
          // ease-out so the shrink settles gently
          const eased = 1 - (1 - p) * (1 - p);
          el.style.transform = p > 0 ? `scale(${(1 - 0.05 * eased).toFixed(4)})` : "";
          el.style.setProperty("--p", eased.toFixed(3));
        });
      });
    };

    let offLenis: (() => void) | undefined;
    const attach = () => {
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis && !offLenis) offLenis = lenis.on("scroll", update);
    };
    attach();
    window.addEventListener("lenis-ready", attach);
    // native scroll covers touch devices, keyboard scrolling and reduced-motion
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("lenis-ready", attach);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      offLenis?.();
      all.forEach(reset);
    };
  }, []);

  return null;
}
