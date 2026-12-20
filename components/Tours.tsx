"use client";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/i18n";
import { scrollToTarget } from "@/lib/scroll";
import { setLight } from "@/lib/wine";
import { Eyebrow, Img, WaveBg } from "./ui";

// מיקום השמש על הקשת לכל חוויה (0 = זריחה, 1 = שקיעה)
const SUN = [0.24, 0.5, 0.88];
const SKY = [
  ["#3a2a22", "#a77a4c"],
  ["#2e2418", "#c79a5a"],
  ["#2a0e10", "#d0643a"],
];
const arcPt = (t: number) => ({ x: 40 + 920 * t, y: 205 - 165 * Math.sin(Math.PI * t) });

function Photo({ i, alt }: { i: number; alt: string }) {
  if (i === 1)
    // הסיור בכרם: פריים מהסרט
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/frames/f_0040.webp" alt={alt} loading="lazy" className="h-full w-full object-cover" />;
  return <Img name={`tours/${i === 0 ? "tour-tasting" : "tour-evening"}`} alt={alt} sizes="(min-width: 768px) 60vw, 90vw" className="h-full w-full object-cover" />;
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0" aria-hidden>
      <path d="M4 10.5 8 14.5 16 5.5" fill="none" stroke="#f2b25c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// יום ביקב: קשת שמש מעל שלוש החוויות. הבחירה מזיזה את השמש, מחליפה את התמונה ומשנה את אור היין.
export default function Tours({ onPick }: { onPick: (id: string) => void }) {
  const { tours, toursSection: ts, ui } = useContent();
  const [sel, setSel] = useState(1);
  const [sun, setSun] = useState(SUN[1]);
  const anim = useRef(SUN[1]);
  const row = useRef<HTMLDivElement>(null);

  const choose = (i: number) => {
    setSel(i);
    setLight(tours[i].id);
  };

  // השמש נעה על הקשת (לא קופצת)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      anim.current += (SUN[sel] - anim.current) * 0.08;
      setSun(anim.current);
      if (Math.abs(SUN[sel] - anim.current) > 0.001) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sel]);

  // נייד: החלקה בין החוויות מזיזה את השמש
  useEffect(() => {
    const r = row.current;
    if (!r) return;
    const f = () => {
      const w = r.scrollWidth - r.clientWidth;
      if (w <= 0) return;
      const p = Math.abs(r.scrollLeft) / w;
      const i = Math.round(p * 2);
      if (i !== sel) choose(i);
    };
    r.addEventListener("scroll", f, { passive: true });
    return () => r.removeEventListener("scroll", f);
  });

  const s = arcPt(sun);
  const t = tours[sel];
  const sky = SKY[sel];

  const arc = (
    <div className="relative" dir="ltr">
      <svg viewBox="0 0 1000 240" className="h-auto w-full" role="radiogroup" aria-label={ts.sunLabel}>
        <defs>
          <radialGradient id="sunG">
            <stop offset="0" stopColor="#fff3d6" />
            <stop offset="0.35" stopColor="#f2b25c" />
            <stop offset="1" stopColor="#f2b25c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M40 205 A 460 165 0 0 1 960 205" fill="none" stroke="#f2b25c" strokeOpacity="0.35" strokeDasharray="2 9" strokeWidth="2" />
        <line x1="0" y1="205" x2="1000" y2="205" stroke="#efe9e2" strokeOpacity="0.2" />
        <circle cx={s.x} cy={s.y} r="70" fill="url(#sunG)" opacity="0.55" />
        <circle cx={s.x} cy={s.y} r="17" fill="#f7c77a" />
        {tours.map((x, i) => {
          const p = arcPt(SUN[i]);
          const on = i === sel;
          return (
            <g key={x.id} role="radio" aria-checked={on} aria-label={`${x.time} · ${x.name}`} tabIndex={0}
              onClick={() => choose(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") (e.preventDefault(), choose(i));
                if (e.key === "ArrowRight") (e.preventDefault(), choose(Math.min(2, sel + 1)));
                if (e.key === "ArrowLeft") (e.preventDefault(), choose(Math.max(0, sel - 1)));
              }}
              className="cursor-pointer outline-none [&:focus-visible_circle.ring]:stroke-candle"
            >
              <circle cx={p.x} cy={p.y} r="34" fill="transparent" />
              <circle className="ring" cx={p.x} cy={p.y} r="7" fill={on ? "#f2b25c" : "#0b0909"} stroke="#f2b25c" strokeWidth="2" />
              <text x={p.x} y={p.y + 40} textAnchor="middle" fontSize="26" fill={on ? "#f2b25c" : "#efe9e2"} fillOpacity={on ? 1 : 0.6} className="font-display">
                {x.time}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );

  return (
    <section id="tours" data-wine="0.25" className="relative scroll-mt-16 px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
      <WaveBg level={0.25} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow className="mb-4">{ts.eyebrow}</Eyebrow>
            <h2 className="font-serif text-5xl font-medium text-ivory md:text-7xl">{ts.title}</h2>
          </div>
          <p className="max-w-sm text-mist/70">{ts.lead}</p>
        </div>

        <div className="mt-8 md:mt-4">{arc}</div>

        {/* דסקטופ: תמונה גדולה + כרטיס זכוכית כהה */}
        <div className="relative mt-4 hidden md:block">
          <div className="relative aspect-[16/8] overflow-hidden ring-1 ring-candle/20" style={{ background: `linear-gradient(${sky[0]}, ${sky[1]})` }}>
            {tours.map((x, i) => (
              <div key={x.id} className="absolute inset-0 transition-opacity duration-[1200ms]" style={{ opacity: i === sel ? 1 : 0 }}>
                <Photo i={i} alt={x.alt} />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-l from-ink/85 via-ink/30 to-transparent ltr:bg-gradient-to-r" />
          </div>
          <article key={t.id} aria-live="polite" className="absolute inset-y-6 start-6 flex w-[25rem] flex-col border border-ivory/15 bg-ink/55 p-8 backdrop-blur-xl [animation:blurIn_0.7s_ease-out_both]">
            <Card t={t} />
          </article>
        </div>

        {/* נייד: scroll-snap */}
        <div ref={row} className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:hidden">
          {tours.map((x, i) => (
            <article key={x.id} className="w-[84vw] shrink-0 snap-center overflow-hidden border border-ivory/15 bg-ink/60">
              <div className="aspect-[4/3]">
                <Photo i={i} alt={x.alt} />
              </div>
              <div className="flex flex-col p-6">
                <Card t={x} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  function Card({ t }: { t: (typeof tours)[number] }) {
    return (
      <>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl italic text-candle">{t.time}</span>
          {t.featured && <span className="rounded-full border border-candle/60 px-3 py-1 text-xs text-candle">{ts.popular}</span>}
        </div>
        <h3 className="mt-3 font-serif text-3xl text-ivory md:text-4xl">{t.name}</h3>
        <p className="mt-1 text-sm text-mist/60">{t.duration}</p>
        <p className="mt-5 flex items-baseline gap-2">
          <span className="font-display text-6xl leading-none text-candle">₪{t.price}</span>
          <span className="text-sm text-mist/60">{ts.perPerson}</span>
        </p>
        <ul className="mt-6 space-y-2.5">
          {t.items.map((it) => (
            <li key={it} className="flex gap-3 text-mist/85">
              <Check />
              {it}
            </li>
          ))}
        </ul>
        <button
          onClick={() => {
            onPick(t.id);
            scrollToTarget("#booking");
          }}
          className="mt-auto min-h-12 rounded-full bg-wine px-7 pt-0 font-medium text-ivory transition hover:bg-ruby md:mt-8"
          style={{ marginTop: "1.75rem" }}
        >
          {ts.cta} {ui.arrow}
        </button>
      </>
    );
  }
}
