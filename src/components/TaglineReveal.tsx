"use client";

import { useEffect, useRef } from "react";

/**
 * Tagline reveal (landing-page-design B11): each word starts muted and
 * colours in one at a time as it crosses the viewport trigger line.
 * IntersectionObserver per word; reduced motion shows the final text at once.
 *
 * No-JS safety: the muted starting state is applied only by JS adding
 * `.tagline-armed` (globals.css). Without JS the paragraph renders at full
 * contrast, and reduced-motion users never see the muted state either —
 * essential information never depends on motion (motion-interaction §4,
 * taste-skill: under reduced motion nothing stays hidden).
 */
export default function TaglineReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    el.classList.add("tagline-armed");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-on");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );
    el.querySelectorAll(".tagline-word").forEach((w) => observer.observe(w));
    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      className="mx-auto max-w-3xl text-center font-display text-3xl font-semibold leading-snug sm:text-4xl"
    >
      {words.map((word, i) => (
        <span key={i} className="tagline-word">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
