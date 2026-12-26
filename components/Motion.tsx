"use client";

import { useEffect } from "react";

/**
 * Scroll reveals, count-up numbers and the "ask about this service" links.
 * The server HTML is complete and visible: only elements still below the screen
 * are hidden (`data-pre`) once this runs, so nothing can stay invisible without JS.
 */
export default function Motion() {
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>("[data-service]");
      const select = document.getElementById("service") as HTMLSelectElement | null;
      if (link && select) select.value = link.dataset.service ?? select.value;
    };
    document.addEventListener("click", pick);
    const offPick = () => document.removeEventListener("click", pick);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return offPick;

    const frames = new Set<number>();
    const texts = new Map<HTMLElement, string>();
    const count = (el: HTMLElement) => {
      const full = texts.get(el) ?? "";
      const m = full.match(/^([\d.]+)(.*)$/);
      if (!m) return;
      const end = parseFloat(m[1]);
      const decimals = (m[1].split(".")[1] ?? "").length;
      const start = performance.now();
      let id = 0;
      const tick = (now: number) => {
        frames.delete(id);
        const t = Math.min(1, Math.max(0, (now - start) / 1100));
        el.textContent = t < 1 ? (end * (1 - Math.pow(1 - t, 4))).toFixed(decimals) + m[2] : full;
        if (t < 1) frames.add((id = requestAnimationFrame(tick)));
      };
      frames.add((id = requestAnimationFrame(tick)));
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          delete el.dataset.pre;
          if (el.dataset.count !== undefined && entry.boundingClientRect.bottom > 0) count(el);
        }),
      // everything above the screen counts as seen, so a fast jump down never leaves gaps behind
      { rootMargin: "1000000px 0px -8% 0px" },
    );
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]"));
    targets
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight)
      .forEach((el) => {
        if (el.dataset.count !== undefined) texts.set(el, el.textContent ?? "");
        else el.dataset.pre = "";
        io.observe(el);
      });

    return () => {
      offPick();
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
      texts.forEach((text, el) => (el.textContent = text));
      targets.forEach((el) => delete el.dataset.pre);
    };
  }, []);

  return null;
}
