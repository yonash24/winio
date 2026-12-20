"use client";
import { useEffect, useRef, useState } from "react";
import { useContent, useLang } from "@/lib/i18n";
import type { WineId } from "@/content";
import { scrollToTarget } from "@/lib/scroll";
import { Eyebrow, Img, WaveBg } from "./ui";

// מספר שזז בעדינות לערך החדש
function Live({ value, lang }: { value: number; lang: string }) {
  const [n, setN] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 600);
      const v = Math.round(a + (value - a) * (1 - Math.pow(1 - p, 3)));
      setN(v);
      from.current = v;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{n.toLocaleString(lang === "he" ? "he-IL" : "en-US")}</>;
}

// ארגז מהיקב: מקישים על בקבוק והוא נופל לתא. סכום חי, 10% הנחה, וההזמנה ממלאת את הטופס.
export default function Gifts() {
  const { gifts: g, wines, ui } = useContent();
  const { lang } = useLang();
  const [size, setSize] = useState<3 | 6>(6);
  // מתחילים עם שני בקבוקים בארגז, כדי שיהיה ברור מה קורה
  const [items, setItems] = useState<{ id: WineId; key: number }[]>([
    { id: "cab", key: 0 },
    { id: "chardonnay", key: 1 },
  ]);
  const key = useRef(2);
  const full = items.length >= size;
  const sum = items.reduce((s, x) => s + wines.find((w) => w.id === x.id)!.price, 0);
  const total = Math.round(sum * 0.9);

  const add = (id: WineId) => {
    if (full) return;
    setItems((l) => [...l, { id, key: key.current++ }]);
  };
  const changeSize = (n: 3 | 6) => {
    setSize(n);
    setItems((l) => l.slice(0, n));
  };
  const order = () => {
    const names = items.map((x) => wines.find((w) => w.id === x.id)!.name);
    window.dispatchEvent(new CustomEvent("winio:crate", { detail: names }));
    scrollToTarget("#booking");
  };

  // מבנה הארגז: 3 בשורה אחת, או 6 בשתי שורות (מבט מלמעלה-קדימה)
  const cols = 3;
  const rows = size / 3;

  return (
    <section id="gifts" data-wine="0.2" className="relative scroll-mt-16 px-5 py-24 md:px-10 md:py-36">
      <WaveBg level={0.22} />
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <Eyebrow className="mb-5">{g.eyebrow}</Eyebrow>
          <h2 className="font-serif text-5xl font-medium leading-tight text-ivory md:text-6xl">{g.title}</h2>
          <p className="mt-5 max-w-md text-lg text-mist/75">{g.lead}</p>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-sm text-mist/60">{g.size}</span>
            <div role="radiogroup" aria-label={g.size} className="flex rounded-full border border-candle/30 p-1">
              {([3, 6] as const).map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={size === n}
                  onClick={() => changeSize(n)}
                  className={`min-h-10 rounded-full px-5 text-sm transition ${size === n ? "bg-candle text-ink" : "text-mist/70 hover:text-ivory"}`}
                >
                  {g.slots(n)}
                </button>
              ))}
            </div>
          </div>

          {/* הבקבוקים: הקשה = לתוך הארגז */}
          <ul className="mt-8 grid grid-cols-4 gap-3">
            {wines.map((w) => (
              <li key={w.id}>
                <button
                  onClick={() => add(w.id)}
                  disabled={full}
                  aria-label={`${g.add}: ${w.name}, ₪${w.price}`}
                  className="group flex w-full flex-col items-center rounded-xl border border-transparent py-2 transition hover:border-candle/30 hover:bg-ivory/[0.03] disabled:opacity-40"
                >
                  <span className="relative block h-28 w-full md:h-36">
                    <Img name={`bottles/bottle-${w.id}`} alt="" sizes="120px" className="h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-2 group-active:translate-y-1" />
                  </span>
                  <span className="mt-1 text-center text-xs leading-tight text-mist/80">{w.name}</span>
                  <span className="font-display text-base text-candle">₪{w.price}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-candle/20 pt-6">
            <div aria-live="polite">
              <p className="text-xs tracking-[0.3em] text-candle/80 ltr:uppercase">{g.total}</p>
              <p className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-6xl leading-none text-candle">
                  ₪<Live value={total} lang={lang} />
                </span>
                {sum > 0 && <span className="text-mist/45 line-through">₪{sum}</span>}
              </p>
              <p className="mt-2 text-sm text-ruby">{g.discount}</p>
            </div>
            <button
              onClick={order}
              disabled={!items.length}
              className="min-h-12 rounded-full bg-wine px-7 font-medium text-ivory shadow-[0_14px_34px_-12px_rgba(194,33,63,0.9)] transition hover:-translate-y-0.5 hover:bg-ruby disabled:translate-y-0 disabled:opacity-40"
            >
              {g.cta} {ui.arrow}
            </button>
          </div>
        </div>

        {/* הארגז */}
        <div className="order-first md:order-none">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-xl" aria-label={`${g.crateLabel}: ${items.length}/${size}`} role="img">
            <svg viewBox="0 0 500 400" className="absolute inset-0 h-full w-full" aria-hidden>
              {/* קיר אחורי ותאים */}
              <path d="M40 120 L460 120 L430 70 L70 70 Z" fill="#2b1a10" stroke="#5a3a26" strokeWidth="2" />
              <rect x="40" y="120" width="420" height="250" fill="#1a0f09" stroke="#5a3a26" strokeWidth="2" />
              {Array.from({ length: cols - 1 }, (_, i) => (
                <line key={i} x1={40 + (420 / cols) * (i + 1)} y1="120" x2={70 + (360 / cols) * (i + 1)} y2="70" stroke="#5a3a26" strokeWidth="2" />
              ))}
            </svg>
            {/* הבקבוקים בתאים */}
            <div className="absolute inset-x-[8%] bottom-[12%] top-[-6%]">
              {Array.from({ length: size }, (_, slot) => {
                const it = items[slot];
                const r = Math.floor(slot / cols), c = slot % cols;
                const back = rows === 2 && r === 0;
                return (
                  <div
                    key={slot}
                    className="absolute bottom-0 h-full"
                    style={{
                      width: `${100 / cols}%`,
                      left: `${(c * 100) / cols + (back ? 3 : 0)}%`,
                      transform: back ? "translateY(-11%) scale(0.88)" : undefined,
                      zIndex: back ? 1 : 2,
                    }}
                  >
                    {it && (
                      <button
                        key={it.key}
                        onClick={() => setItems((l) => l.filter((x) => x.key !== it.key))}
                        aria-label={`${g.remove}: ${wines.find((w) => w.id === it.id)!.name}`}
                        className="absolute inset-x-0 bottom-0 h-[92%] [animation:dropIn_0.75s_cubic-bezier(.3,1.5,.5,1)_both]"
                      >
                        <Img name={`bottles/bottle-${it.id}`} alt="" sizes="160px" className="h-full w-full object-contain object-bottom" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            {/* חזית הארגז מעל הבקבוקים */}
            <svg viewBox="0 0 500 400" className="pointer-events-none absolute inset-0 z-10 h-full w-full" aria-hidden>
              <defs>
                <linearGradient id="oak" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7a5236" />
                  <stop offset="1" stopColor="#4a2f1e" />
                </linearGradient>
              </defs>
              <rect x="30" y="250" width="440" height="130" rx="3" fill="url(#oak)" stroke="#f2b25c" strokeOpacity="0.45" strokeWidth="1.5" />
              {[278, 306, 334, 362].map((y) => (
                <path key={y} d={`M34 ${y} C 140 ${y - 3}, 300 ${y + 3}, 466 ${y - 1}`} stroke="#2b1a10" strokeOpacity="0.35" fill="none" />
              ))}
              <rect x="30" y="250" width="440" height="10" fill="#8a6142" />
              <circle cx="52" cy="268" r="3" fill="#2b1a10" />
              <circle cx="448" cy="268" r="3" fill="#2b1a10" />
              <circle cx="52" cy="362" r="3" fill="#2b1a10" />
              <circle cx="448" cy="362" r="3" fill="#2b1a10" />
              <text x="250" y="332" textAnchor="middle" fontSize="44" letterSpacing="18" fill="#2b1a10" fillOpacity="0.75" className="font-display" style={{ filter: "blur(0.4px)" }}>
                WINIO
              </text>
              <text x="250" y="356" textAnchor="middle" fontSize="11" letterSpacing="6" fill="#2b1a10" fillOpacity="0.6" className="font-display">
                EST. 1962 · UPPER GALILEE
              </text>
            </svg>
          </div>
          <p className="mt-3 text-center text-sm text-mist/60" aria-live="polite">
            {full ? g.full : items.length === 0 ? g.empty : `${items.length} / ${size}`}
          </p>
        </div>
      </div>

      {/* מועדון היקב */}
      <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-6 border-y border-candle/20 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-5">
          <svg viewBox="0 0 40 40" className="h-11 w-11 shrink-0" aria-hidden>
            <circle cx="20" cy="20" r="18" fill="none" stroke="#f2b25c" strokeOpacity="0.6" />
            <path d="M20 8 C 14 16 14 22 20 26 C 26 22 26 16 20 8Z M20 26 V32 M15 32 H25" stroke="#f2b25c" fill="none" strokeWidth="1.4" />
          </svg>
          <div>
            <h3 className="font-serif text-3xl text-ivory">{g.club.title}</h3>
            <p className="mt-2 max-w-2xl text-mist/70">{g.club.text}</p>
          </div>
        </div>
        <button
          onClick={() => {
            window.dispatchEvent(new CustomEvent("winio:club"));
            scrollToTarget("#booking");
          }}
          className="min-h-12 shrink-0 rounded-full border border-candle/50 px-7 text-ivory transition hover:bg-candle hover:text-ink"
        >
          {g.club.cta} {ui.arrow}
        </button>
      </div>
    </section>
  );
}
