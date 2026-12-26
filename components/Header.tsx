"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Highlight the section crossing the middle of the screen.
  useEffect(() => {
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(`#${e.target.id}`) : seen.delete(`#${e.target.id}`)));
        setActive([...seen].pop() ?? "");
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 md:top-5">
      <div className="scroll-progress" aria-hidden />
      <div
        ref={box}
        className="mx-auto max-w-4xl overflow-hidden rounded-[1.75rem] border-2 border-ink bg-paper shadow-pop"
      >
        <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2 md:h-16">
          <a href="#top" className="inline-flex h-11 items-center font-display text-lg font-extrabold tracking-tight text-ink" aria-label={`${site.name}, home`}>
            Nazmul<span className="text-brand">.</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                className="inline-flex h-11 items-center rounded-full px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-lime aria-[current]:bg-ink aria-[current]:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary hidden h-11 px-5 md:inline-flex">
              Hire me
            </a>
            <button
              ref={toggle}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors active:bg-lime md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Always in the page so it can open and close smoothly; `inert` removes it from tab order while closed. */}
        <div className="menu md:hidden" data-open={open} inert={!open}>
          <nav id="mobile-menu" aria-label="Mobile" data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain">
            <div className="flex flex-col gap-1 border-t-2 border-ink p-3">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href ? "location" : undefined}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-ink active:bg-lime aria-[current]:bg-lime"
                >
                  {item.label}
                </a>
              ))}
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary mt-2 shrink-0">
                Hire me
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
