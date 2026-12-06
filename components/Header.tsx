"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 md:top-5">
      <div className="mx-auto max-w-4xl rounded-[1.75rem] border-2 border-ink bg-paper/90 shadow-pop backdrop-blur-md">
        <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2 md:h-16">
          <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-ink" aria-label={`${site.name}, home`}>
            Nazmul<span className="text-brand">.</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-lime">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary hidden h-10 px-5 md:inline-flex">
              Hire me
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col gap-1 border-t-2 border-ink p-3 md:hidden">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-lime">
                {item.label}
              </a>
            ))}
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Hire me
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
