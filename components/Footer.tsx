"use client";
import { useEffect, useRef } from "react";
import { useContent } from "@/lib/i18n";
import { business } from "@/content";
import { scrollToTarget, scrollToTop } from "@/lib/scroll";

// WINIO ענק בקו מתאר. כשמגיעים לתחתית, האותיות מתמלאות ביין מלמטה.
export default function Footer() {
  const { ui, nav, business: biz, footer } = useContent();
  const ref = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const f = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / r.height));
      const lvl = Math.max(0, Math.min(1, (p - 0.35) / 0.6));
      if (fill.current) fill.current.style.clipPath = `inset(${((1 - lvl) * 100).toFixed(1)}% 0 0 0)`;
      if (line.current) {
        line.current.style.top = `${((1 - lvl) * 100).toFixed(1)}%`;
        line.current.style.opacity = lvl > 0.01 && lvl < 0.99 ? "1" : "0";
      }
    };
    const on = () => (raf ||= requestAnimationFrame(f));
    f();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer ref={ref} data-wine="0" className="relative overflow-hidden bg-ink px-5 pb-28 pt-20 md:px-10 md:pb-14">
      <button onClick={scrollToTop} aria-label="WINIO" className="relative mx-auto block w-full max-w-6xl" dir="ltr">
        <span className="block select-none text-center font-display text-[24vw] font-medium leading-[0.9] tracking-[0.12em] text-transparent [-webkit-text-stroke:1.5px_rgba(242,178,92,0.3)] md:text-[17rem]">
          WINIO
        </span>
        <div ref={fill} aria-hidden className="absolute inset-0" style={{ clipPath: "inset(100% 0 0 0)" }}>
          <span className="block bg-gradient-to-b from-ruby via-wine to-garnet bg-clip-text text-center font-display text-[24vw] font-medium leading-[0.9] tracking-[0.12em] text-transparent md:text-[17rem]">
            WINIO
          </span>
        </div>
        <div ref={line} aria-hidden className="pointer-events-none absolute inset-x-[4%] h-[2px] bg-gradient-to-r from-transparent via-ruby to-transparent opacity-0 shadow-[0_0_12px_rgba(194,33,63,0.9)]" />
      </button>

      <div className="mx-auto mt-10 grid max-w-6xl gap-10 border-t border-candle/15 pt-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl italic text-candle">{ui.tagline}</p>
          <p className="mt-2 text-mist/55">{footer.note}</p>
        </div>
        <div className="space-y-1 text-mist/70">
          <p>{biz.name}</p>
          <p>{biz.address}</p>
          <p>{biz.hours}</p>
          <a href={`tel:${business.phoneIntl}`} dir="ltr" className="inline-block text-ivory hover:text-candle">
            {business.phone}
          </a>
        </div>
        <nav aria-label={ui.menu}>
          <ul className="grid grid-cols-2 gap-y-1 text-mist/70">
            {nav.map((n) => (
              <li key={n.target}>
                <button onClick={() => scrollToTarget(n.target)} className="min-h-10 hover:text-candle">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs text-mist/40">{ui.demoNote}</p>
    </footer>
  );
}
