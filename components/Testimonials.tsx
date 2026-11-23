"use client";
import { useEffect, useState } from "react";
import { testimonials } from "@/content";
import { Star } from "./icons";
import Reveal from "./Reveal";
import Panel from "./Panel";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6500);
    return () => clearInterval(t);
  }, [paused, n]);
  const arrow =
    "flex h-12 w-12 items-center justify-center rounded-full border border-white/35 text-white transition hover:bg-white hover:text-wine";
  return (
    <section className="px-4 py-12 md:px-10 md:py-20">
     <Panel tone="wine" className="relative overflow-hidden">
      <p aria-hidden className="pointer-events-none absolute start-6 top-0 select-none font-serif text-[16rem] leading-none text-white/10">
        ”
      </p>
      <div className="relative mx-auto max-w-3xl text-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <Reveal>
          <p className="mb-10 text-sm tracking-[0.3em] text-white/70">מה אומרים האורחים</p>
        </Reveal>
        <div className="grid">
          {testimonials.map((t, k) => (
            <figure
              key={t.who}
              className={`col-start-1 row-start-1 transition-all duration-700 ${
                k === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <div className="mb-6 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} />
                ))}
              </div>
              <blockquote className="font-serif text-3xl leading-snug md:text-5xl">{t.text}</blockquote>
              <figcaption className="mt-8 text-white/70">{t.who}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-6">
          <button className={arrow} aria-label="הקודם" onClick={() => setI((i + n - 1) % n)}>
            →
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, k) => (
              <button
                key={t.who}
                aria-label={`המלצה ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-white" : "w-2 bg-white/35"}`}
              />
            ))}
          </div>
          <button className={arrow} aria-label="הבא" onClick={() => setI((i + 1) % n)}>
            ←
          </button>
        </div>
      </div>
     </Panel>
    </section>
  );
}
