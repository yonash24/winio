"use client";
import { useEffect, useState } from "react";
import { film } from "@/scenes.config";
import { scrollToTarget, scrollToTop } from "@/lib/scroll";
import { useContent } from "@/lib/i18n";
import LangToggle from "./LangToggle";

// תפריט עליון: שקוף מעל הסרט, ולבן אחרי שהסרט נגמר.
export default function Header() {
  const { nav, ui } = useContent();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > window.innerHeight * (film.totalScreens + 1) - 90);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        solid ? "bg-white/85 text-ink shadow-[0_1px_0_rgba(138,28,51,0.12)] backdrop-blur-xl" : "text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 md:px-10">
        <button
          onClick={scrollToTop}
          className={`pe-[0.4em] font-display text-xl font-medium tracking-[0.4em] ${solid ? "text-wine" : ""}`}
        >
          WINIO
        </button>
        <nav className="hidden gap-9 text-sm md:flex ltr:tracking-[0.15em]">
          {nav.map((n) => (
            <button
              key={n.target}
              onClick={() => scrollToTarget(n.target)}
              className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ltr:after:origin-left"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-4">
          <LangToggle solid={solid} />
          <button
            onClick={() => scrollToTarget("#booking")}
            className="whitespace-nowrap rounded-full bg-wine px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(138,28,51,0.8)] transition hover:-translate-y-0.5 hover:bg-[#a82340] md:px-5"
          >
            {ui.bookTasting}
          </button>
        </div>
      </div>
    </header>
  );
}
