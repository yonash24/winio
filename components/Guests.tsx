"use client";
import { useRef, useState } from "react";
import { useContent, useLang } from "@/lib/i18n";
import { Eyebrow, WaveBg } from "./ui";

// חתימות "בכתב יד" שמצוירות בקו
const SIGS = [
  "M5 40 C 20 5, 35 5, 30 35 S 50 50, 60 25 S 80 5, 85 30 C 90 45, 100 40, 110 22 S 130 30, 150 28",
  "M5 30 C 15 10, 30 50, 45 25 C 55 8, 62 40, 75 30 S 95 10, 105 32 C 112 45, 125 20, 150 24",
  "M5 35 C 25 30, 30 5, 45 15 S 40 45, 60 38 S 85 12, 95 26 S 120 44, 150 18",
];

type Page = { kind: "info" } | { kind: "review"; i: number } | { kind: "end" };

// ספר האורחים: ספר פתוח, דפים שמתהפכים באמת (CSS 3D), ואפשר לגרור את פינת הדף
export default function Guests() {
  const { testimonials: list, testimonialsSection: ts, ui } = useContent();
  const { lang } = useLang();
  const rtl = lang === "he";
  const pages: Page[] = [{ kind: "info" }, ...list.map((_, i) => ({ kind: "review" as const, i })), { kind: "end" }];
  // דסקטופ: עמוד 0 קבוע, ועלים: [1,2], [3,4], [5,6]
  const leaves = Math.ceil((pages.length - 1) / 2);
  const [k, setK] = useState(0); // כמה עלים הופכו
  const maxK = leaves - 1;
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef(0);
  const book = useRef<HTMLDivElement>(null);
  // נייד: עמוד אחד, מתחילים ישר בביקורת הראשונה (הדירוג כתוב מעל הספר)
  const [m, setM] = useState(1);
  const [flip, setFlip] = useState(0);
  const touch = useRef(0);

  const go = (d: number) => setK((x) => Math.max(0, Math.min(maxK, x + d)));
  const mGo = (d: number) => {
    const n = Math.max(1, Math.min(pages.length - 2, m + d));
    if (n === m) return;
    setFlip(d);
    setTimeout(() => {
      setM(n);
      setFlip(0);
    }, 280);
  };

  const face = (p: Page | undefined, side: "l" | "r", visible: boolean) => {
    if (!p) return <div className="paper h-full w-full" />;
    const inner = side === "l" ? "md:pe-14" : "md:ps-14";
    if (p.kind === "info")
      return (
        <div className={`paper flex h-full w-full flex-col items-center justify-center p-10 text-center ${inner}`}>
          <p className="font-display text-sm tracking-[0.5em] text-wine">WINIO</p>
          <p className="mt-6 font-display text-8xl leading-none text-wine">{ts.rating}</p>
          <div className="mt-3 flex gap-1 text-candle" aria-hidden>
            {"★★★★★".split("").map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
          <p className="mt-4 font-serif text-xl text-ink/70">{ts.ratingText}</p>
          <div className="mt-8 h-px w-20 bg-wine/30" />
          <p className="mt-6 font-display italic text-ink/50">{ts.title}</p>
        </div>
      );
    if (p.kind === "end")
      return (
        <div className={`paper flex h-full w-full items-center justify-center ${inner}`}>
          <svg viewBox="0 0 80 80" className="h-20 w-20 opacity-50" aria-hidden>
            <path d="M40 10 C 26 30 26 46 40 54 C 54 46 54 30 40 10Z M40 54 V70 M30 70 H50" stroke="#8a1c33" fill="none" strokeWidth="1.5" />
          </svg>
        </div>
      );
    const r = list[p.i];
    return (
      <figure className={`paper relative flex h-full w-full flex-col justify-center p-9 md:p-12 ${inner}`}>
        <span aria-hidden className="wine-ring absolute h-28 w-28" style={{ [p.i % 2 ? "bottom" : "top"]: "6%", [p.i % 2 ? "left" : "right"]: "7%" } as React.CSSProperties} />
        <p className="font-display text-xs tracking-[0.35em] text-ink/45 ltr:uppercase">{r.when}</p>
        <blockquote className="relative mt-4 font-serif text-2xl font-light leading-[1.6] text-ink/85 ltr:font-display ltr:text-[1.75rem] ltr:italic md:text-[1.7rem]">
          {r.text}
        </blockquote>
        <figcaption className="mt-8">
          <svg viewBox="0 0 155 55" className="h-12 w-36" aria-hidden>
            <path d={SIGS[p.i % SIGS.length]} fill="none" stroke="#4a0d1a" strokeWidth="2" strokeLinecap="round" className={visible ? "sig on" : "sig"} />
          </svg>
          <span className="block font-serif text-lg text-ink/70">{r.who}</span>
        </figcaption>
      </figure>
    );
  };

  // גרירת פינת הדף
  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = e.clientX;
    setDrag(0);
  };
  const onMove = (e: React.PointerEvent) => {
    if (drag === null) return;
    const w = book.current!.clientWidth / 2;
    const dx = (e.clientX - start.current) * (rtl ? 1 : -1);
    setDrag(Math.max(-1, Math.min(1, dx / w)));
  };
  const onUp = () => {
    if (drag === null) return;
    if (drag > 0.35) go(1);
    else if (drag < -0.35) go(-1);
    setDrag(null);
  };

  const sign = rtl ? 1 : -1; // כיוון ההיפוך: בעברית מהשמאל לימין
  return (
    <section id="guests" data-wine="0.1" className="relative scroll-mt-16 px-5 py-24 md:px-10 md:py-32">
      <WaveBg level={0.12} />
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Eyebrow className="mb-4 justify-center">{ts.eyebrow}</Eyebrow>
          <h2 className="font-serif text-5xl font-medium text-ivory md:text-6xl">{ts.title}</h2>
          <p className="mt-4 text-mist/70">
            <span className="font-display text-2xl text-candle">{ts.rating}</span> · {ts.ratingText}
          </p>
        </div>

        {/* דסקטופ: ספר פתוח */}
        <div className="mt-14 hidden justify-center md:flex">
          <div ref={book} className="book relative aspect-[16/10] w-full max-w-5xl" style={{ perspective: "2400px" }}>
            {/* עמוד קבוע בצד ההתחלה */}
            <div className="absolute inset-y-0 w-1/2 ltr:left-0 rtl:right-0">{face(pages[0], rtl ? "r" : "l", k === 0)}</div>
            {/* העלים */}
            {Array.from({ length: leaves }, (_, i) => {
              const turned = i < k;
              const front = pages[1 + i * 2], back = pages[2 + i * 2];
              let rot = turned ? 180 : 0;
              if (drag !== null && drag > 0 && i === k && k < maxK) rot = drag * 180;
              if (drag !== null && drag < 0 && i === k - 1) rot = 180 + drag * 180;
              const z = rot > 90 ? i + 1 : leaves - i + 1;
              return (
                <div
                  key={i}
                  className="leaf absolute inset-y-0 w-1/2 ltr:right-0 rtl:left-0"
                  style={{
                    transformOrigin: rtl ? "right center" : "left center",
                    transform: `rotateY(${sign * rot}deg)`,
                    transition: drag !== null ? "none" : "transform 1.1s cubic-bezier(.45,.05,.25,1), z-index 0s 0.55s",
                    zIndex: z,
                    transformStyle: "preserve-3d",
                  }}
                  onPointerDown={i === k || i === k - 1 ? onDown : undefined}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    {face(front, rtl ? "l" : "r", i === k)}
                    <span aria-hidden className="page-shade absolute inset-0" style={{ opacity: Math.min(0.5, Math.sin((rot * Math.PI) / 180) * 0.5) }} />
                  </div>
                  <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: "rotateY(180deg)" }}>
                    {face(back, rtl ? "r" : "l", i === k - 1)}
                  </div>
                </div>
              );
            })}
            {/* התפר */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(74,13,26,0.18)_42%,rgba(0,0,0,0.35)_50%,rgba(74,13,26,0.18)_58%,transparent)]" />
            <p className="absolute -bottom-9 end-0 text-xs text-mist/50">{ts.dragHint}</p>
          </div>
        </div>

        {/* נייד: דף אחד, החלקה מדפדפת */}
        <div
          className="mx-auto mt-10 max-w-sm md:hidden"
          style={{ perspective: "1600px" }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) mGo((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
          }}
        >
          <div
            className="aspect-[3/4] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
            style={{
              transformOrigin: rtl ? "right center" : "left center",
              transform: `rotateY(${flip ? sign * 90 * (flip > 0 ? 1 : -1) : 0}deg)`,
              transition: "transform 0.28s ease-in",
            }}
          >
            {face(pages[m], "r", true)}
          </div>
        </div>

        {/* הקודם / הבא */}
        <div className="mt-14 flex items-center justify-center gap-6">
          <button aria-label={ts.prev} onClick={() => (window.innerWidth < 768 ? mGo(-1) : go(-1))} className="flex h-12 w-12 items-center justify-center rounded-full border border-candle/40 text-candle transition hover:bg-candle hover:text-ink">
            {ui.prev}
          </button>
          <span className="min-w-16 text-center font-display text-lg text-mist/70" aria-live="polite">
            <span className="hidden md:inline">{ts.item} {k + 1} / {leaves}</span>
            <span className="md:hidden">{ts.item} {m} / {pages.length - 2}</span>
          </span>
          <button aria-label={ts.next} onClick={() => (window.innerWidth < 768 ? mGo(1) : go(1))} className="flex h-12 w-12 items-center justify-center rounded-full border border-candle/40 text-candle transition hover:bg-candle hover:text-ink">
            {ui.next}
          </button>
        </div>
      </div>
    </section>
  );
}
