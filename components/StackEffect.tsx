"use client";

import { useEffect } from "react";

/**
 * Stacking cards: every `[data-stack]` item pins near the top while the next one
 * slides over it, and the pinned one shrinks slightly (desktop only).
 */
export default function StackEffect() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]"));
    if (!all.length) return;
    // items sharing the same data-stack value form one stack
    const groups = new Map<string, HTMLElement[]>();
    all.forEach((el) => groups.set(el.dataset.stack ?? "", [...(groups.get(el.dataset.stack ?? "") ?? []), el]));

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      groups.forEach((items) => {
        items.forEach((el, i) => {
          const next = items[i + 1];
          if (!desktop.matches || reduce.matches || !next) {
            el.style.transform = "";
            return;
          }
          const top = parseFloat(getComputedStyle(el).top) || 0;
          const gap = parseFloat(getComputedStyle(el.parentElement as HTMLElement).rowGap) || 24;
          const travel = el.offsetHeight + gap;
          const p = Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - top) / travel));
          el.style.transform = p > 0 ? `scale(${(1 - 0.06 * p).toFixed(4)})` : "";
        });
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      all.forEach((el) => (el.style.transform = ""));
    };
  }, []);

  return null;
}
