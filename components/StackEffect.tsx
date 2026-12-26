"use client";

import { useEffect } from "react";

type LenisLike = { on: (event: "scroll", cb: () => void) => () => void };
type Group = { items: HTMLElement[]; tops: number[]; travel: number[] };

/**
 * Stacking cards: every `[data-stack]` item pins near the top while the next one
 * slides over it. The covered card shrinks slightly and dims. CSS (`.stack-card`)
 * decides when cards pin, so screens too short for a full card get a plain list.
 *
 * Sizes are measured only on resize. While scrolling, all positions are read first
 * and all styles written after, so the browser never has to lay out twice a frame.
 */
export default function StackEffect() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]"));
    if (!all.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let groups: Group[] = [];

    const reset = (el: HTMLElement) => {
      el.style.transform = "";
      el.style.removeProperty("--p");
    };

    const update = () => {
      const writes: [HTMLElement, number][] = [];
      groups.forEach(({ items, tops, travel }) => {
        items.forEach((el, i) => {
          const next = items[i + 1];
          if (!next) return;
          const raw = 1 - (next.getBoundingClientRect().top - tops[i]) / travel[i];
          const p = Math.max(0, Math.min(1, raw));
          writes.push([el, 1 - (1 - p) * (1 - p)]); // ease-out so the shrink settles gently
        });
      });
      writes.forEach(([el, p]) => {
        const value = p.toFixed(3);
        if (el.style.getPropertyValue("--p") === value) return;
        el.style.transform = p > 0 ? `scale(${(1 - 0.05 * p).toFixed(4)})` : "";
        el.style.setProperty("--p", value);
      });
    };

    const measure = () => {
      const map = new Map<string, HTMLElement[]>();
      all.forEach((el) => {
        reset(el);
        const key = el.dataset.stack ?? "";
        map.set(key, [...(map.get(key) ?? []), el]);
      });
      groups = reduce.matches
        ? []
        : [...map.values()]
            .filter((items) => getComputedStyle(items[0]).position === "sticky")
            .map((items) => {
              const gap = parseFloat(getComputedStyle(items[0].parentElement as HTMLElement).rowGap) || 24;
              return {
                items,
                tops: items.map((el) => parseFloat(getComputedStyle(el).top) || 0),
                travel: items.map((el) => el.offsetHeight + gap),
              };
            });
      update();
    };

    let offLenis: (() => void) | undefined;
    const attach = () => {
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis && !offLenis) offLenis = lenis.on("scroll", update);
    };
    attach();
    window.addEventListener("lenis-ready", attach);
    // native scroll covers touch devices and keyboard scrolling
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    reduce.addEventListener("change", measure);
    document.fonts?.ready.then(measure);
    measure();

    return () => {
      window.removeEventListener("lenis-ready", attach);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
      offLenis?.();
      all.forEach(reset);
    };
  }, []);

  return null;
}
