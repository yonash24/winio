"use client";
import { useState } from "react";
import { useContent } from "@/lib/i18n";
import { setTint } from "@/lib/wine";
import ScrollWords from "./ScrollWords";
import VintageDial from "./VintageDial";
import { Eyebrow, Img, WaveBg } from "./ui";

const LOOKS: Record<string, string> = {
  sepia: "sepia(0.95) contrast(1.08) brightness(0.92)",
  faded: "sepia(0.45) saturate(0.55) contrast(0.88) brightness(1.06)",
  warm: "sepia(0.22) saturate(1.2) brightness(1.02)",
  plain: "none",
};

// הסיפור: הטקסט באוויר, ומתחתיו, ביין, חוגת הבציר ותמונה משפחתית בפסה־פרטו
export default function Story() {
  const { story } = useContent();
  const ch = story.chapters;
  const [i, setI] = useState(ch.length - 1);
  const [prev, setPrev] = useState(i);
  const [swap, setSwap] = useState(0);
  const go = (k: number) => {
    if (k === i) return;
    setPrev(i);
    setI(k);
    setSwap((s) => s + 1);
    setTint(ch[k].year);
  };
  const c = ch[i];

  return (
    <section id="story" data-wine="edge" data-wine-min="0.07" data-wine-max="0.86"className="relative scroll-mt-16 px-5 pb-28 pt-24 md:px-10 md:pb-40 md:pt-36">
      <WaveBg level={0.45} />
      <div className="mx-auto max-w-5xl">
        <Eyebrow className="mb-8">{story.eyebrow}</Eyebrow>
        <ScrollWords text={story.text} className="font-serif text-3xl font-light leading-[1.55] text-ivory md:text-[3.4rem] md:leading-[1.45]" />
      </div>

      {/* פני היין נצמדים לקו הזה: הטקסט באוויר, החוגה והתמונה ביין */}
      <div data-wine-edge aria-hidden className="mt-12 h-0 md:mt-20" />
      <div className="mx-auto mt-12 grid max-w-6xl items-center gap-12 md:mt-20 md:grid-cols-[1fr_1.1fr] md:gap-20">
        {/* תמונה ישנה באלבום */}
        <figure className="relative mx-auto w-full max-w-md md:order-2">
          <div className="relative rotate-[-1.5deg] bg-ivory p-3 pb-14 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] md:p-4 md:pb-16">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              {ch.map((x, k) => (
                <Img
                  key={k}
                  name={`story/${x.img}`}
                  alt={x.title}
                  sizes="(min-width: 768px) 440px, 90vw"
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,filter] duration-[1100ms] ease-out"
                  style={{ opacity: k === i ? 1 : k === prev ? 0.001 : 0, filter: LOOKS[x.look] }}
                />
              ))}
              {/* גרעין שמבליח במעבר */}
              <div key={swap} aria-hidden className="grain pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay [animation:grainFlash_1.1s_ease-out]" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-2xl italic text-oak md:bottom-4">
              {c.label}
            </figcaption>
          </div>
          <span className="absolute -top-3 start-1/2 h-7 w-24 -translate-x-1/2 rotate-2 bg-mist/70 shadow-sm rtl:translate-x-1/2" aria-hidden />
        </figure>

        <div className="md:order-1">
          <div className="mx-auto w-[min(76vw,22rem)] md:w-[24rem]">
            <VintageDial
              labels={ch.map((x) => x.label)}
              value={i}
              onChange={go}
              label={story.dialLabel}
              valueText={`${c.label}: ${c.title}`}
            />
          </div>
          <p className="mt-4 text-center text-sm text-mist/60">{story.dialHint}</p>
          <div aria-live="polite" className="relative mt-8 min-h-[11rem] text-center md:text-start">
            <div key={i} className="[animation:blurIn_0.8s_ease-out_both]">
              <p className="font-display text-6xl leading-none text-candle">{c.label}</p>
              <h3 className="mt-3 font-serif text-3xl text-ivory md:text-4xl">{c.title}</h3>
              <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-mist/80 md:mx-0">{c.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
