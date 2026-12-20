"use client";
import { useState } from "react";
import { useContent } from "@/lib/i18n";
import { wineColor, type WineId } from "@/content";
import { scrollToTarget } from "@/lib/scroll";
import CountUp from "./CountUp";
import { Eyebrow, Img, WaveBg } from "./ui";

// החלקות על התמונה מלמעלה (viewBox 1280x720, לפי vineyard-aerial)
const PLOTS: Record<WineId, { pts: string; c: [number, number] }> = {
  cab: { pts: "70,40 440,8 600,250 190,330", c: [330, 170] },
  chardonnay: { pts: "640,85 1205,50 1240,255 700,285", c: [940, 170] },
  merlot: { pts: "295,425 640,370 720,715 315,720", c: [500, 560] },
  rose: { pts: "750,405 1215,335 1280,640 890,712", c: [1020, 520] },
};

// הכרם: מפת חלקות אינטראקטיבית, והמספרים כמקרא של מפה
export default function Vineyard() {
  const { band, vineyard: v, stats, wines, ui } = useContent();
  const [sel, setSel] = useState<WineId | null>(null);
  const plot = v.plots.find((p) => p.id === sel);
  const zoom = sel ? PLOTS[sel].c : [640, 360];

  return (
    <section id="vineyard" data-wine="0.12" className="relative scroll-mt-16 px-5 py-24 md:px-10 md:py-36">
      <WaveBg level={0.15} />
      <div className="mx-auto max-w-6xl">
        <Eyebrow className="mb-6">{band.eyebrow}</Eyebrow>
        <h2 className="max-w-4xl font-serif text-5xl font-medium leading-[1.1] text-ivory md:text-8xl">{band.title}</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist/75">{v.lead}</p>

        <div className="relative mt-12 md:mt-16">
          {/* המפה */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-candle/25 md:aspect-video">
            <div
              className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
              style={{ transform: sel ? "scale(1.18)" : "scale(1)", transformOrigin: `${(zoom[0] / 1280) * 100}% ${(zoom[1] / 720) * 100}%` }}
            >
              <Img name="vineyard/vineyard-aerial" alt={v.mapLabel} sizes="(min-width: 1200px) 1150px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />
              <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="group" aria-label={v.mapLabel}>
                {v.plots.map((p) => {
                  const on = sel === p.id;
                  return (
                    <g key={p.id}>
                      <polygon
                        points={PLOTS[p.id].pts}
                        role="button"
                        tabIndex={0}
                        aria-pressed={on}
                        aria-label={`${p.name} · ${p.variety}`}
                        onClick={() => setSel(on ? null : p.id)}
                        onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setSel(p.id)}
                        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(on ? null : p.id))}
                        fill={wineColor[p.id]}
                        fillOpacity={on ? 0.55 : 0}
                        stroke="#f2b25c"
                        strokeWidth={on ? 3 : 1.6}
                        strokeDasharray={on ? "none" : "10 7"}
                        className="cursor-pointer outline-none transition-[fill-opacity,stroke-width] duration-500 focus-visible:stroke-[4]"
                        style={{ filter: "drop-shadow(0 0 6px rgba(11,9,9,0.8))" }}
                      />
                      <g pointerEvents="none" transform={`translate(${PLOTS[p.id].c[0]} ${PLOTS[p.id].c[1]})`}>
                        <circle r={on ? 9 : 6} fill="#f2b25c" />
                        <circle r="16" fill="none" stroke="#f2b25c" strokeOpacity="0.5" className="origin-center animate-[ping_2.4s_ease-out_infinite]" />
                        <text y="-24" textAnchor="middle" fill="#faf7f2" fontSize="26" className="font-display" style={{ paintOrder: "stroke", stroke: "rgba(11,9,9,0.7)", strokeWidth: 5 }}>
                          {p.variety}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* כרטיס החלקה (דסקטופ) */}
            <div
              aria-live="polite"
              className={`absolute bottom-5 end-5 hidden w-80 border border-candle/30 bg-ink/80 p-6 backdrop-blur-md transition-all duration-500 md:block ${plot ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
            >
              {plot && <PlotCard plot={plot} wineName={wines.find((w) => w.id === plot.id)!.name} />}
            </div>
          </div>

          {/* צ'יפים ובנייד: הכרטיס מתחת */}
          <div className="mt-5 flex flex-wrap gap-2 md:hidden">
            {v.plots.map((p) => (
              <button
                key={p.id}
                onClick={() => setSel(sel === p.id ? null : p.id)}
                aria-pressed={sel === p.id}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition ${sel === p.id ? "border-candle bg-candle/15 text-ivory" : "border-mist/25 text-mist/75"}`}
              >
                <span className="h-3 w-3 rounded-full" style={{ background: wineColor[p.id] }} />
                {p.variety}
              </button>
            ))}
          </div>
          {plot && (
            <div className="mt-4 border border-candle/30 bg-ink/70 p-6 md:hidden">
              <PlotCard plot={plot} wineName={wines.find((w) => w.id === plot.id)!.name} />
            </div>
          )}
        </div>

        {/* מקרא: 4 המספרים על קו דק */}
        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 md:mt-24 md:grid-cols-4">
          {stats.map((s, k) => (
            <div key={k} className="border-t border-candle/30 pt-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-5xl leading-none text-candle md:text-7xl">
                <CountUp value={s.value} plain={s.plain} />
              </dd>
              <dd className="mt-3 text-sm tracking-wide text-mist/70">{s.label}</dd>
            </div>
          ))}
        </dl>

        {/* שורת "תווית" */}
        <ul className="mt-14 flex flex-col divide-candle/20 border-y border-candle/20 md:flex-row md:divide-x rtl:md:divide-x-reverse">
          {band.facts.map((f) => (
            <li key={f.k} className="flex flex-1 items-baseline justify-between gap-4 px-1 py-4 md:flex-col md:items-center md:justify-center md:gap-1 md:py-6">
              <span className="text-xs tracking-[0.3em] text-candle/80 ltr:uppercase">{f.k}</span>
              <span className="font-serif text-xl text-ivory">{f.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  function PlotCard({ plot, wineName }: { plot: (typeof v.plots)[number]; wineName: string }) {
    return (
      <div>
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 rounded-full ring-2 ring-candle/40" style={{ background: wineColor[plot.id] }} />
          <p className="font-serif text-2xl text-ivory">{plot.name}</p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-mist/70">{plot.note}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          {[
            [v.variety, plot.variety],
            [v.age, plot.age],
            [v.altitude, plot.altitude],
            [v.soil, plot.soil],
          ].map(([k, val]) => (
            <div key={k}>
              <dt className="text-[0.7rem] tracking-[0.2em] text-candle/80 ltr:uppercase">{k}</dt>
              <dd className="text-ivory">{val}</dd>
            </div>
          ))}
        </dl>
        <button
          onClick={() => {
            window.dispatchEvent(new CustomEvent("winio:bottle", { detail: plot.id }));
            scrollToTarget("#wines");
          }}
          className="mt-5 flex min-h-11 items-center gap-2 text-sm text-candle underline-offset-4 hover:underline"
        >
          {v.wineLink}: {wineName} {ui.arrow}
        </button>
      </div>
    );
  }
}
