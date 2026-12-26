"use client";

import { useRef } from "react";

/** Leans the card a few degrees towards a mouse pointer. Touch and reduced motion get a still card. */
export default function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (x: number, y: number) => {
    ref.current?.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    ref.current?.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
  };
  return (
    <div
      className={`[perspective:1100px] ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => set(0, 0)}
    >
      <div ref={ref} className="tilt">
        {children}
      </div>
    </div>
  );
}
