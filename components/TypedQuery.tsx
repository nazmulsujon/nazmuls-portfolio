"use client";

import { useEffect, useState } from "react";

export default function TypedQuery({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(words[0].length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index];
    let timer: ReturnType<typeof setTimeout>;
    if (count < word.length) {
      timer = setTimeout(() => setCount(count + 1), 90);
    } else {
      timer = setTimeout(() => {
        setIndex((index + 1) % words.length);
        setCount(0);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [count, index, words]);

  return (
    <span aria-label={words.join(", ")}>
      <span aria-hidden>{words[index].slice(0, count)}</span>
      <span aria-hidden className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-blink bg-ink" />
    </span>
  );
}
