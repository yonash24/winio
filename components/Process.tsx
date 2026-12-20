"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useContent, useLang } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Eyebrow, Img, WaveBg } from "./ui";

const PHOTOS = ["process/process-harvest", "process/process-press", "process/process-barrels"];
const LOW = 0.15, HIGH = 0.85;

function Num({ n }: { n: number }) {
  return (
    <span aria-hidden className="font-display text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:1.5px_#f2b25c] md:text-[8rem]">
      {String(n).padStart(2, "0")}
    </span>
  );
}

// סרט קולנוע של צילומים: 3 תמונות, שני שלבים בכל אחת. היין מאחור עולה שלב אחרי שלב, כמו חבית שמתמלאת.
export default function Process() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const { process, ui } = useContent();
  const { lang } = useLang();
  // מתחילים בגרסת הנייד (בלי נעיצה), ועוברים לדסקטופ אחרי הבדיקה: כך לא מפרקים אלמנט נעוץ של GSAP
  const [desk, setDesk] = useState(false);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const f = () => setDesk(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const setLevel = (p: number) => {
    const s = Math.min(5, Math.floor(p * 6));
    setStep(s);
    if (sec.current) sec.current.dataset.wine = String(LOW + ((HIGH - LOW) * s) / 5);
  };

  // דסקטופ: נעיצה ותנועה אופקית
  useEffect(() => {
    const el = pin.current, tr = track.current;
    if (!desk || reduced || !el || !tr) return;
    const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);
    const sign = lang === "he" ? 1 : -1;
    const ctx = gsap.context(() => {
      const tw = gsap.to(tr, {
        x: () => sign * dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => "+=" + dist() * 1.15,
          invalidateOnRefresh: true,
          onUpdate: (s) => setLevel(s.progress),
        },
      });
      // parallax פנימי בתמונות
      tr.querySelectorAll<HTMLElement>("[data-par]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -6 * sign }, { xPercent: 6 * sign, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => "+=" + dist() * 1.15, scrub: true } });
      });
      void tw;
    }, el);
    return () => ctx.revert();
  }, [desk, reduced, lang]);

  // נייד: הכרטיס שבמרכז קובע את המפלס
  useEffect(() => {
    const r = row.current;
    if (desk || !r) return;
    const f = () => {
      const w = r.scrollWidth - r.clientWidth;
      setLevel(w > 0 ? Math.abs(r.scrollLeft) / w : 0);
    };
    f();
    r.addEventListener("scroll", f, { passive: true });
    return () => r.removeEventListener("scroll", f);
  }, [desk]);

  const head = (
    <div data-wine-cap className="px-5 md:px-16">
      <Eyebrow className="mb-4">{process.eyebrow}</Eyebrow>
      <h2 className="font-serif text-5xl font-medium text-ivory md:text-7xl">{process.title}</h2>
    </div>
  );

  const meter = (
    <div className="px-5 md:px-16" aria-hidden>
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-0 top-1/2 h-px bg-mist/20" />
        <span
          className="absolute top-1/2 h-px origin-right bg-candle transition-transform duration-500 ltr:origin-left start-0 end-0"
          style={{ transform: `scaleX(${step / 5})` }}
        />
        {process.steps.map((s, k) => (
          <span key={k} className="relative flex flex-col items-center">
            <span className={`h-3 w-3 rounded-full border transition-colors duration-500 ${k <= step ? "border-candle bg-candle" : "border-mist/40 bg-ink"}`} />
            <span className={`absolute top-5 whitespace-nowrap text-xs transition-colors ${k === step ? "text-candle" : "text-mist/40"}`}>{s.title}</span>
          </span>
        ))}
      </div>
      <p className={`mt-10 text-xs tracking-[0.25em] text-mist/50 transition-opacity duration-500 ltr:uppercase ${step >= 5 ? "opacity-0" : ""}`}>{ui.keepScrolling}</p>
    </div>
  );

  // נייד / הפחתת תנועה: רצועת scroll-snap
  if (!desk || reduced) {
    return (
      <section ref={sec} id="process" data-wine={LOW} className="relative scroll-mt-16 py-24">
        <WaveBg level={0.3} />
        {head}
        <div ref={row} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:px-16">
          {process.steps.map((s, k) => (
            <article key={k} className="relative h-[30rem] w-[82vw] shrink-0 snap-center overflow-hidden bg-ink md:w-auto">
              <Img
                name={PHOTOS[Math.floor(k / 2)]}
                alt={process.alts[Math.floor(k / 2)]}
                sizes="82vw"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: k % 2 === 0 ? "20% 50%" : "80% 50%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <Num n={k + 1} />
                <h3 className="mt-1 font-serif text-3xl text-ivory">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-mist/85">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">{meter}</div>
      </section>
    );
  }

  return (
    <section ref={sec} id="process" data-wine={LOW} className="relative">
      <div ref={pin} className="flex h-svh flex-col justify-center gap-8 overflow-hidden pt-16">
        {head}
        <div ref={track} className="flex w-max gap-5 px-16">
          {PHOTOS.map((ph, k) => (
            <figure key={ph} className="relative h-[56vh] w-[78vw] max-w-[1180px] shrink-0 overflow-hidden bg-ink">
              {/* חורי פילם */}
              <div aria-hidden className="film-holes absolute inset-x-0 top-0 z-10 h-5 bg-ink" />
              <div aria-hidden className="film-holes absolute inset-x-0 bottom-0 z-10 h-5 bg-ink" />
              <div data-par className="absolute -inset-x-[8%] inset-y-0">
                <Img name={ph} alt={process.alts[k]} sizes="80vw" className="h-full w-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-ink/10" />
              <figcaption className="absolute inset-x-0 bottom-5 grid grid-cols-2 gap-10 px-10 pb-6">
                {[0, 1].map((j) => {
                  const n = k * 2 + j;
                  const st = process.steps[n];
                  return (
                    <div key={j} className={`transition-opacity duration-700 ${n <= step + 1 ? "opacity-100" : "opacity-40"}`}>
                      <Num n={n + 1} />
                      <h3 className="-mt-2 font-serif text-4xl text-ivory">{st.title}</h3>
                      <p className="mt-3 max-w-md text-lg leading-relaxed text-mist/85">{st.text}</p>
                    </div>
                  );
                })}
              </figcaption>
            </figure>
          ))}
        </div>
        {meter}
      </div>
    </section>
  );
}
