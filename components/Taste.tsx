"use client";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/i18n";
import { wineColor, type WineId } from "@/content";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useInView } from "@/lib/useInView";
import Swirl, { type SwirlHandle } from "./Swirl";
import { Eyebrow } from "./ui";
import Bars from "./Bars";

// איך טועמים: כוס גדולה לערבול, וארבעה צעדים שנדלקים לפי מה שעושים
export default function Taste() {
  const { taste: t, wines, winesSection: ws } = useContent();
  const reduced = useReducedMotion();
  const [id, setId] = useState<WineId>("cab");
  const [done, setDone] = useState([false, false, false, false]);
  const [sips, setSips] = useState(0);
  const glass = useRef<SwirlHandle>(null);
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const w = wines.find((x) => x.id === id)!;

  const mark = (k: number) => setDone((d) => (d[k] ? d : d.map((v, i) => (i === k ? true : v))));
  useEffect(() => {
    if (seen) mark(0);
  }, [seen]);
  useEffect(() => {
    if (reduced) setDone([true, true, true, false]);
  }, [reduced]);

  const pick = (x: WineId) => {
    setId(x);
    setSips(0);
    setDone((d) => [true, d[1], d[2], false]);
    glass.current?.refill();
  };

  return (
    <section id="taste" data-wine="0" className="relative scroll-mt-16 px-5 py-24 md:px-10 md:py-36">
      <div ref={ref} className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        <div className="relative md:order-2">
          {/* הילה של נר מאחורי הכוס */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgba(242,178,92,0.18),transparent)]" />
          <Swirl
            ref={glass}
            color={wineColor[id]}
            aromas={w.aromas}
            label={t.glassLabel}
            reduced={reduced}
            onTurns={(n) => n >= 1.5 && mark(1)}
            onAroma={() => mark(2)}
            onSip={() => {
              setSips((s) => s + 1);
              mark(3);
            }}
          />
          {!reduced && <p className="mt-2 text-center font-display text-lg italic text-candle/80">{t.dragHint}</p>}
          <div className="mt-4 flex justify-center gap-3">
            {!reduced && (
              <button onClick={() => glass.current?.auto()} className="min-h-11 rounded-full border border-candle/40 px-5 text-sm text-ivory transition hover:border-candle hover:bg-candle/10">
                {t.swirlForMe}
              </button>
            )}
            <button
              onClick={() => glass.current?.sip()}
              className="min-h-11 rounded-full bg-wine px-6 text-sm font-medium text-ivory shadow-[0_10px_30px_-10px_rgba(194,33,63,0.8)] transition hover:bg-ruby"
            >
              {sips ? t.sipAgain : t.sip}
            </button>
          </div>
          {reduced && (
            <p className="mt-4 text-center text-mist/80">
              {t.aromasTitle} {w.aromas.join(" · ")}
            </p>
          )}
        </div>

        <div className="md:order-1">
          <Eyebrow className="mb-5">{t.eyebrow}</Eyebrow>
          <h2 className="font-serif text-5xl font-medium leading-tight text-ivory md:text-6xl">{t.title}</h2>
          <p className="mt-5 max-w-md text-lg text-mist/75">{t.lead}</p>

          <p className="mt-10 text-xs tracking-[0.3em] text-candle/80 ltr:uppercase">{t.pick}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t.pick}>
            {wines.map((x) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={id === x.id}
                onClick={() => pick(x.id)}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition ${id === x.id ? "border-candle bg-candle/10 text-ivory" : "border-mist/20 text-mist/70 hover:border-mist/50"}`}
              >
                <span className="h-3.5 w-3.5 rounded-full ring-1 ring-ivory/30" style={{ background: wineColor[x.id] }} />
                {x.name}
              </button>
            ))}
          </div>

          <ol className="mt-10 space-y-1">
            {t.steps.map((s, k) => (
              <li key={s.k} className={`flex gap-5 border-t border-mist/10 py-4 transition-opacity duration-700 ${done[k] ? "opacity-100" : "opacity-45"}`}>
                <span
                  aria-hidden
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-display text-lg transition-colors duration-500 ${done[k] ? "border-candle bg-candle text-ink" : "border-mist/30 text-mist/60"}`}
                >
                  {done[k] ? "✓" : k + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-ivory">
                    {s.title}
                    <span className="sr-only">{done[k] ? " ✓" : ""}</span>
                  </h3>
                  <p className="mt-1 text-mist/70">{s.text}</p>
                  {k === 3 && done[3] && (
                    <div className="mt-4 max-w-xs">
                      <Bars w={w} labels={ws} shown dark />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
