"use client";
import { useState } from "react";
import { useContent } from "@/lib/i18n";
import { business } from "@/content";
import { Eyebrow, WaveBg } from "./ui";

// פקק קטן ב-SVG: בפתיחה הוא "נחלץ" (עולה ומסתובב)
function Cork({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-11 w-11 shrink-0 items-end justify-center" aria-hidden>
      <svg viewBox="0 0 44 44" className="absolute inset-0">
        <path d="M14 44 V30 C14 27 17 26 17 24 V20 H27 V24 C27 26 30 27 30 30 V44" fill="none" stroke="#efe9e2" strokeOpacity="0.35" strokeWidth="1.4" />
      </svg>
      <svg
        viewBox="0 0 20 24"
        className="relative mb-[17px] h-6 w-5 transition-transform duration-700 ease-[cubic-bezier(.3,1.6,.5,1)]"
        style={{ transform: open ? "translateY(-16px) rotate(-28deg)" : "none" }}
      >
        <rect x="2" y="1" width="16" height="22" rx="3" fill="#b88a5a" />
        <rect x="2" y="1" width="16" height="22" rx="3" fill="url(#corkDots)" />
        <path d="M2 19 H18" stroke="#8a1c33" strokeWidth="3" opacity={open ? 0.9 : 0} />
        <defs>
          <pattern id="corkDots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.8" fill="#6b4a2c" opacity="0.6" />
          </pattern>
        </defs>
      </svg>
    </span>
  );
}

// לפני שמגיעים: שאלות עם פקקים, ומפת קו של הגליל עם הדרך ליקב
export default function Visit() {
  const { faq, faqSection, visit: v } = useContent();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="visit" data-wine="0.3" className="relative scroll-mt-16 px-5 py-24 md:px-10 md:py-32">
      <WaveBg level={0.3} />
      <div id="faq" className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <div>
          <Eyebrow className="mb-4">{faqSection.eyebrow}</Eyebrow>
          <h2 className="font-serif text-5xl font-medium text-ivory md:text-6xl">{faqSection.title}</h2>
          <div className="mt-10 border-t border-mist/10">
            {faq.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="border-b border-mist/10">
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-center gap-5 py-5 text-start"
                    >
                      <Cork open={isOpen} />
                      <span className={`font-serif text-xl transition-colors md:text-2xl ${isOpen ? "text-candle" : "text-ivory"}`}>{f.q}</span>
                    </button>
                  </h3>
                  <div id={`faq-${i}`} role="region" className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="relative mb-6 ms-16 ps-5">
                        {/* קו רובי שזולג לאורך התשובה */}
                        <span className="absolute start-0 top-0 w-[2px] bg-gradient-to-b from-ruby to-ruby/0 transition-[height] delay-200 duration-[900ms] ease-out" style={{ height: isOpen ? "100%" : "0%" }} />
                        <p className="leading-loose text-mist/75">{f.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* איך מגיעים */}
        <div>
          <h3 className="font-serif text-4xl text-ivory">{v.title}</h3>
          <div className="mt-8 overflow-hidden border border-candle/20 bg-ink/60">
            <svg viewBox="0 0 400 260" className="h-auto w-full" role="img" aria-label={v.mapLabel}>
              {/* קווי גובה */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path
                  key={i}
                  d={`M -10 ${60 + i * 34} C 60 ${30 + i * 36}, 120 ${95 + i * 30}, 200 ${55 + i * 34} S 330 ${20 + i * 38}, 410 ${70 + i * 30}`}
                  fill="none"
                  stroke="#f2b25c"
                  strokeOpacity={0.1 + (i % 2) * 0.06}
                />
              ))}
              <ellipse cx="282" cy="96" rx="58" ry="30" fill="none" stroke="#f2b25c" strokeOpacity="0.18" />
              <ellipse cx="282" cy="96" rx="34" ry="16" fill="none" stroke="#f2b25c" strokeOpacity="0.22" />
              {/* הכביש */}
              <path d="M 20 250 C 90 220, 70 170, 150 160 S 240 150, 270 104" fill="none" stroke="#efe9e2" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="1 0" />
              <path d="M 20 250 C 90 220, 70 170, 150 160 S 240 150, 270 104" fill="none" stroke="#0b0909" strokeWidth="1" strokeDasharray="6 6" />
              <text x="120" y="190" fill="#efe9e2" fillOpacity="0.6" fontSize="11" className="font-display" transform="rotate(-8 120 190)">
                {v.road}
              </text>
              {/* שורות גפנים קטנות */}
              {Array.from({ length: 7 }, (_, i) => (
                <line key={i} x1={300 + i * 8} y1="120" x2={316 + i * 8} y2="150" stroke="#c2213f" strokeOpacity="0.5" strokeWidth="1.5" />
              ))}
              {/* היקב, פועם לאט */}
              <circle cx="275" cy="100" r="18" fill="#c2213f" fillOpacity="0.25" className="origin-[275px_100px] animate-[pulseDot_2.8s_ease-out_infinite] motion-reduce:animate-none" />
              <circle cx="275" cy="100" r="6" fill="#c2213f" stroke="#faf7f2" strokeWidth="2" />
              <text x="290" y="88" fill="#faf7f2" fontSize="14" className="font-display" letterSpacing="3">
                WINIO
              </text>
              <text x="24" y="236" fill="#efe9e2" fillOpacity="0.45" fontSize="10" className="font-display" letterSpacing="2">
                N ↑
              </text>
            </svg>
          </div>
          <dl className="mt-6 divide-y divide-mist/10">
            {v.items.map((x) => (
              <div key={x.k} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="text-xs tracking-[0.25em] text-candle/80 ltr:uppercase">{x.k}</dt>
                <dd className="text-end text-mist/85">{x.v}</dd>
              </div>
            ))}
          </dl>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full border border-candle/50 px-6 text-ivory transition hover:bg-candle hover:text-ink"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
              <path d="M10 1 C 6 1 3 4 3 8 C 3 13 10 19 10 19 S 17 13 17 8 C 17 4 14 1 10 1Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="10" cy="8" r="2.5" fill="currentColor" />
            </svg>
            {v.navigate}
          </a>
        </div>
      </div>
    </section>
  );
}
