"use client";

import { useEffect, useState } from "react";

/** Types each word, waits, erases it, then types the next. Pauses while the tab is hidden (timers are throttled). */
export default function TypedQuery({ words }: { words: string[] }) {
  const [{ index, count, erase }, set] = useState({ index: 0, count: words[0].length, erase: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = count === words[index].length;
    const timer = setTimeout(
      () => {
        if (erase && count === 0) set({ index: (index + 1) % words.length, count: 1, erase: false });
        else if (erase || full) set({ index, count: count - 1, erase: true });
        else set({ index, count: count + 1, erase: false });
      },
      erase ? 40 : full ? 1600 : 85,
    );
    return () => clearTimeout(timer);
  }, [index, count, erase, words]);

  return (
    <span aria-hidden>
      {words[index].slice(0, count)}
      <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-blink bg-ink" />
    </span>
  );
}
