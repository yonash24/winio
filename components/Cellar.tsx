"use client";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/i18n";
import type { WineId, WineKind } from "@/content";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { scrollToTarget } from "@/lib/scroll";
import Bars from "./Bars";
import { Eyebrow, Img } from "./ui";

const filters: ("all" | WineKind)[] = ["all", "red", "white", "rose"];
const POS: Record<WineId, number> = { cab: 19, merlot: 36, chardonnay: 64, rose: 81 }; // מרכז כל בקבוק (% מרוחב הבמה)

// המרתף לאור נר: הסקשן חשוך, הסמן הוא נר שחושף את הקמרון ואת הבקבוקים, ועל כל בקבוק ברק שזז עם הנר
export default function Cellar() {
  const { wines, winesSection: ws, ui } = useContent();
  const reduced = useReducedMotion();
  const [f, setF] = useState<"all" | WineKind>("all");
  const [open, setOpen] = useState<WineId | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -0.15, y: 0.45, entered: false, follow: false });

  // בקבוק שנבחר מהכרם
  useEffect(() => {
    const h = (e: Event) => setOpen((e as CustomEvent).detail as WineId);
    window.addEventListener("winio:bottle", h);
    return () => window.removeEventListener("winio:bottle", h);
  }, []);

  // הנר: מיקום מוחלק, ריצוד איטי של הרדיוס, וכיוון הברק על כל בקבוק. הכול ב-CSS vars, לא ב-state.
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced) return;
    let raf = 0, x = -0.15, y = 0.45, t = 0, last = performance.now(), visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      // הכניסה: הנר נכנס לבד מהצד ונח על הקברנה
      if (visible && !target.current.entered) {
        target.current.entered = true;
        target.current.x = POS.cab / 100;
        target.current.y = 0.5;
        setTimeout(() => (target.current.follow = true), 1600);
      }
    }, { threshold: 0.35 });
    io.observe(el);
    const bottles = Array.from(el.querySelectorAll<HTMLElement>("[data-bx]"));
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      t += dt;
      const k = 1 - Math.exp(-dt * (target.current.follow ? 6 : 2.2));
      x += (target.current.x - x) * k;
      y += (target.current.y - y) * k;
      const flick = 1 + 0.04 * (Math.sin(t * 1.7) * 0.6 + Math.sin(t * 2.9 + 1) * 0.4);
      el.style.setProperty("--cx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--cy", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${(flick * 1).toFixed(3)}`);
      const w = el.clientWidth;
      for (const b of bottles) {
        const bx = parseFloat(b.dataset.bx!) / 100;
        const d = (x - bx) * w; // מרחק אופקי בפיקסלים
        b.style.setProperty("--d", `${Math.max(-1, Math.min(1, d / (w * 0.22))).toFixed(3)}`);
        b.style.setProperty("--lit", `${Math.max(0, 1 - Math.hypot(d / w, (y - 0.5) * 0.6) * 3.2).toFixed(3)}`);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  const moveCandle = (e: React.PointerEvent) => {
    if (!target.current.follow || open) return;
    if (e.pointerType !== "mouse" && e.buttons === 0) return;
    const r = stage.current!.getBoundingClientRect();
    target.current.x = (e.clientX - r.left) / r.width;
    target.current.y = (e.clientY - r.top) / r.height;
  };
  const focusBottle = (id: WineId) => {
    target.current.x = POS[id] / 100;
    target.current.y = 0.52;
  };

  // נייד: הנר יושב מעל הבקבוק שבמרכז השורה
  useEffect(() => {
    const r = row.current;
    if (!r) return;
    const f = () => {
      if (window.innerWidth >= 768) return;
      const mid = r.getBoundingClientRect().left + r.clientWidth / 2;
      let best: HTMLElement | null = null, bd = 1e9;
      r.querySelectorAll<HTMLElement>("[data-bottle]").forEach((b) => {
        const br = b.getBoundingClientRect();
        const d = Math.abs(br.left + br.width / 2 - mid);
        if (d < bd) (bd = d), (best = b);
      });
      if (best && stage.current) {
        const sr = stage.current.getBoundingClientRect(), br = (best as HTMLElement).getBoundingClientRect();
        target.current.x = (br.left + br.width / 2 - sr.left) / sr.width;
        target.current.y = 0.5;
      }
    };
    r.addEventListener("scroll", f, { passive: true });
    return () => r.removeEventListener("scroll", f);
  }, []);

  const w = wines.find((x) => x.id === open);
  const match = (k: WineKind) => f === "all" || k === f;

  const bottle = (x: (typeof wines)[number], mobile: boolean) => {
    const on = match(x.kind);
    const chosen = open === x.id;
    return (
      <button
        key={x.id}
        data-bottle={x.id}
        data-bx={POS[x.id]}
        onClick={() => {
          focusBottle(x.id);
          setOpen(x.id);
        }}
        onFocus={() => focusBottle(x.id)}
        aria-label={`${ws.open} ${x.name} ${x.year}`}
        aria-expanded={chosen}
        className={`group outline-none transition-[transform,filter,opacity] duration-700 ease-out focus-visible:[&_.tag]:ring-2 focus-visible:[&_.tag]:ring-candle ${
          mobile ? "relative h-[56svh] w-[58vw] shrink-0 snap-center" : "absolute bottom-[21%] h-[54%] aspect-[2/3] -translate-x-1/2 rtl:translate-x-1/2"
        }`}
        style={{
          ...(mobile ? {} : { insetInlineStart: undefined, left: `${POS[x.id]}%` }),
          transform: `${mobile ? "" : "translateX(-50%) "}scale(${chosen ? 1.08 : on ? 1 : 0.86})`,
          filter: on ? "none" : "brightness(0.35) blur(1px)",
          opacity: on ? 1 : 0.6,
        }}
      >
        <span className="absolute inset-0">
          <Img name={`bottles/bottle-${x.id}`} alt="" sizes="(min-width: 768px) 260px, 58vw" className="h-full w-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.7)]" />
          {/* התווית: WINIO והשם */}
          <span className="absolute left-[37%] right-[37%] top-[48.5%] flex h-[25%] flex-col items-center justify-between py-[4%] text-center text-ink">
            <span className="flex flex-col items-center">
              <span className="ps-[0.3em] font-display text-[clamp(7px,0.85vw,13px)] tracking-[0.3em]">WINIO</span>
              <span className="mt-0.5 h-px w-3/5 bg-wine/40" />
            </span>
            <span className="font-display text-[clamp(6px,0.65vw,10px)] italic leading-tight">{x.year}</span>
          </span>
          {/* הברק: פס צר שזז לפי הנר, במסכה של הבקבוק */}
          {!reduced && (
            <span
              aria-hidden
              className="glint absolute inset-0"
              style={{
                WebkitMaskImage: `url(/images/bottles/bottle-${x.id}-640.webp)`,
                maskImage: `url(/images/bottles/bottle-${x.id}-640.webp)`,
              }}
            />
          )}
        </span>
        {/* תג קרטון תלוי על הצוואר */}
        <span className="tag absolute left-1/2 top-[19%] origin-top -translate-x-[10%] rotate-[8deg] transition-transform duration-700 group-hover:rotate-[-4deg]">
          <span className="absolute -top-5 left-3 h-6 w-px bg-mist/60" />
          <span className="block min-w-[6.5rem] rounded-[3px] bg-ivory px-3 py-2 text-start text-ink shadow-[0_10px_20px_-6px_rgba(0,0,0,0.7)] [clip-path:polygon(10px_0,100%_0,100%_100%,10px_100%,0_50%)] ps-4">
            <span className="block font-serif text-[0.8rem] leading-tight">{x.name}</span>
            <span className="block font-display text-xs italic text-wine">{x.year}</span>
          </span>
        </span>
      </button>
    );
  };

  return (
    <section id="wines" data-wine="0" className="relative scroll-mt-16 overflow-hidden bg-ink py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <Eyebrow className="mb-4">{ws.eyebrow}</Eyebrow>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-5xl font-medium text-ivory md:text-7xl">{ws.title}</h2>
            <p className="mt-4 max-w-md text-mist/70">
              <span className="hidden [@media(hover:hover)]:inline">{ws.lead}</span>
              <span className="[@media(hover:hover)]:hidden">{ws.leadTouch}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group">
            {filters.map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                aria-pressed={f === x}
                className={`min-h-11 rounded-full border px-5 text-sm transition ${f === x ? "border-candle bg-candle text-ink" : "border-mist/25 text-mist/75 hover:border-candle/70"}`}
              >
                {ws.filters[x]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* הבמה */}
      <div
        ref={stage}
        onPointerMove={moveCandle}
        onPointerDown={moveCandle}
        className={`cellar relative mx-auto mt-10 h-[78svh] max-w-[1500px] select-none md:mt-12 md:aspect-video md:h-auto md:max-h-[86svh] ${reduced ? "cellar-still" : ""}`}
        style={{ ["--cx" as string]: "-15%", ["--cy" as string]: "45%", ["--r" as string]: "1" }}
      >
        <Img name="cellar/cellar-vault" alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        {/* דסקטופ: ארבעה בקבוקים על מדף האבן */}
        <div className="absolute inset-0 hidden md:block">{wines.map((x) => bottle(x, false))}</div>
        {/* נייד: שורת scroll-snap */}
        <div ref={row} className="no-scrollbar absolute inset-x-0 bottom-[6%] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[21vw] md:hidden">
          {wines.map((x) => bottle(x, true))}
        </div>
        {/* החושך, והנר */}
        <div aria-hidden className="cellar-dark pointer-events-none absolute inset-0" />
        <div aria-hidden className="cellar-glow pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink opacity-80" />

        {/* דף הטעימות */}
        {w && (
          <div className="fixed inset-x-0 bottom-0 z-50 md:absolute md:inset-x-auto md:bottom-auto md:end-[4%] md:top-1/2 md:w-[24rem] md:-translate-y-1/2">
            <button aria-label={ui.close} onClick={() => setOpen(null)} className="fixed inset-0 bg-ink/60 md:hidden" />
            <article
              role="dialog"
              aria-label={`${ws.tastingNotes}: ${w.name}`}
              className="label-paper relative max-h-[82svh] overflow-y-auto rounded-t-2xl p-7 text-ink shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)] [animation:sheetIn_0.6s_cubic-bezier(.2,.8,.2,1)_both] md:rounded-[4px] md:p-8"
            >
              <button onClick={() => setOpen(null)} aria-label={ui.close} className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-ink/50 hover:text-wine">
                ×
              </button>
              <p className="text-center font-display text-sm tracking-[0.5em] text-wine">WINIO</p>
              <div className="mx-auto mt-3 h-px w-16 bg-wine/40" />
              <p className="mt-5 text-center text-xs tracking-[0.3em] text-ink/55 ltr:uppercase">
                {ws.filters[w.kind]} · {ws.vintage} {w.year}
              </p>
              <h3 className="mt-2 text-center font-serif text-4xl">{w.name}</h3>
              <p className="mt-4 text-center leading-relaxed text-ink/70">{w.note}</p>
              <div className="mt-6">
                <Bars w={w} labels={ws} shown />
              </div>
              <p className="mt-5 text-sm text-ink/60">
                {ws.pairsWith} {w.pairing}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
                <span className="font-display text-4xl text-wine">₪{w.price}</span>
                <button
                  onClick={() => {
                    setOpen(null);
                    scrollToTarget("#booking");
                  }}
                  className="min-h-11 rounded-full bg-wine px-6 text-sm font-medium text-ivory transition hover:bg-ruby"
                >
                  {ws.cta} {ui.arrow}
                </button>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
