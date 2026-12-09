"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

// טקסט שהמילים שלו "נדלקות" אחת אחת תוך כדי הגלילה.
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-w]"),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [reduced, text]);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w className={`inline-block ${reduced ? "" : "opacity-[0.14]"}`}>
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}
