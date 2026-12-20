"use client";
import { useEffect, useRef, useState } from "react";
import { scrollToTarget, scrollToTop } from "@/lib/scroll";
import { useContent } from "@/lib/i18n";
import LangToggle from "./LangToggle";

// תפריט עליון: שקוף מעל הסרט. אחרי #pour: ink/70 עם blur וקו ruby דק.
// ליד WINIO כוס קטנה שמתמלאת ביין לפי ההתקדמות בדף.
export default function Header() {
  const { nav, ui } = useContent();
  const [solid, setSolid] = useState(false);
  const wineRect = useRef<SVGRectElement>(null);
  useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const pour = document.getElementById("pour");
      const r = pour?.getBoundingClientRect();
      setSolid(!!r && r.bottom < window.innerHeight * 1.02);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      // הקערה: מ-y=13 (ריק) עד y=3 (מלא)
      if (wineRect.current) wineRect.current.setAttribute("y", String(13 - 10 * p));
    };
    const on = () => (raf ||= requestAnimationFrame(f));
    f();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-ivory transition-[background-color,backdrop-filter] duration-500 ${
        solid ? "bg-ink/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-10">
        <button onClick={scrollToTop} className="flex items-center gap-2.5" aria-label={`WINIO · ${ui.pageProgress}`}>
          <svg viewBox="0 0 16 24" className="h-6 w-4" aria-hidden>
            <defs>
              <clipPath id="bowlClip">
                <path d="M2.5 1.5 H13.5 C 14 6, 13.5 11, 8 13.5 C 2.5 11, 2 6, 2.5 1.5Z" />
              </clipPath>
            </defs>
            <rect ref={wineRect} x="0" y="13" width="16" height="14" fill="#c2213f" clipPath="url(#bowlClip)" />
            <path d="M2.5 1.5 H13.5 C 14 6, 13.5 11, 8 13.5 C 2.5 11, 2 6, 2.5 1.5Z M8 13.5 V21 M4.5 22 H11.5" fill="none" stroke="#f2b25c" strokeWidth="1.1" />
          </svg>
          <span className="pe-[0.4em] font-display text-xl font-medium tracking-[0.4em]">WINIO</span>
        </button>
        <nav aria-label={ui.menu} className="hidden gap-7 text-sm lg:flex ltr:tracking-[0.12em]">
          {nav.map((n) => (
            <button
              key={n.target}
              onClick={() => scrollToTarget(n.target)}
              className="relative py-1 text-ivory/85 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-candle after:transition-transform after:duration-300 hover:text-ivory hover:after:scale-x-100 ltr:after:origin-left"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-4">
          <LangToggle solid={false} />
          <button
            onClick={() => scrollToTarget("#booking")}
            className="animate-glow whitespace-nowrap rounded-full bg-gradient-to-b from-ruby to-wine px-4 py-2 text-sm font-medium text-ivory ring-1 ring-ivory/20 transition hover:-translate-y-0.5 md:px-5"
          >
            {ui.bookTasting}
          </button>
        </div>
      </div>
      {/* קו ruby דק בתחתית, אחרי ההצפה */}
      <span aria-hidden className={`absolute inset-x-0 bottom-0 h-px origin-center bg-gradient-to-r from-transparent via-ruby to-transparent transition-transform duration-700 ${solid ? "scale-x-100" : "scale-x-0"}`} />
    </header>
  );
}
