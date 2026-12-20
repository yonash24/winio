"use client";
import { useEffect, useState } from "react";
import { useContent } from "@/lib/i18n";

// הפתיח: צוואר בקבוק בקווים דקים, וחולץ פקקים שמסתובב ושולף את הפקק לפי אחוז הטעינה.
// ב-100%: הפקק יוצא, רגע של שקט, ומשב אור זהוב עולה מהצוואר אל הסרט.
export default function Loader({ progress, done }: { progress: number; done: boolean }) {
  const { loader } = useContent();
  const [phase, setPhase] = useState<"load" | "pop" | "light" | "gone">("load");
  useEffect(() => {
    if (!done) return;
    setPhase("pop");
    const a = setTimeout(() => setPhase("light"), 650);
    const b = setTimeout(() => setPhase("gone"), 1900);
    return () => (clearTimeout(a), clearTimeout(b));
  }, [done]);
  if (phase === "gone") return null;
  const p = done ? 1 : progress;
  const pct = Math.round(p * 100);
  const lift = phase === "load" ? p * 46 : 150; // כמה הפקק עלה (יחידות SVG)
  const letters = "WINIO".split("");

  return (
    <div
      role="status"
      aria-label={`${loader.label} ${pct}%`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-ink transition-opacity duration-[900ms] ${phase === "light" ? "pointer-events-none opacity-0 delay-500" : "opacity-100"}`}
    >
      <h1 className="mb-6 flex pe-[0.45em] font-display text-5xl font-medium tracking-[0.45em] text-ivory md:text-6xl" dir="ltr">
        {letters.map((l, i) => (
          <span key={i} className="transition-[opacity,filter,transform] duration-700" style={{ opacity: p * 5 > i ? 1 : 0.06, filter: p * 5 > i ? "none" : "blur(6px)", transform: p * 5 > i ? "none" : "translateY(6px)" }}>
            {l}
          </span>
        ))}
      </h1>
      <svg viewBox="0 0 200 300" className="h-[46svh] max-h-[420px] w-auto overflow-visible" aria-hidden>
        <defs>
          <radialGradient id="burst" cx="0.5" cy="1" r="1">
            <stop offset="0" stopColor="#ffe6b8" stopOpacity="0.95" />
            <stop offset="0.4" stopColor="#f2b25c" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f2b25c" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* משב האור */}
        <ellipse cx="100" cy="150" rx="90" ry="140" fill="url(#burst)" className="origin-[100px_160px] transition-[transform,opacity] duration-[1300ms] ease-out" style={{ opacity: phase === "light" ? 1 : 0, transform: phase === "light" ? "scale(9)" : "scale(0.2)" }} />
        {/* צוואר הבקבוק */}
        <path d="M70 300 V230 C70 205 78 196 78 180 V150 H122 V180 C122 196 130 205 130 230 V300" fill="none" stroke="#f2b25c" strokeWidth="1.4" />
        <path d="M76 150 H124 V142 H76 Z" fill="none" stroke="#f2b25c" strokeWidth="1.4" />
        {/* הפקק + חולץ הפקקים */}
        <g style={{ transform: `translateY(${-lift}px)`, transition: phase === "pop" ? "transform 0.6s cubic-bezier(.5,-0.4,.6,1)" : "transform 0.25s ease-out", opacity: phase === "light" ? 0 : 1 }}>
          <rect x="82" y="138" width="36" height="62" rx="4" fill="#0b0909" stroke="#f2b25c" strokeWidth="1.4" />
          <text x="100" y="176" textAnchor="middle" fill="#f2b25c" fontSize="17" className="font-display">
            {pct}
          </text>
          {/* הספירלה מסתובבת */}
          <g style={{ transform: `rotate(${p * 900}deg)`, transformOrigin: "100px 110px", transformBox: "view-box" }}>
            <path d="M100 136 C 112 132, 112 126, 100 124 C 88 122, 88 116, 100 114 C 112 112, 112 106, 100 104 C 88 102, 88 96, 100 94 V60" fill="none" stroke="#efe9e2" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <path d="M60 60 H140" stroke="#efe9e2" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="60" r="5" fill="none" stroke="#efe9e2" strokeWidth="1.4" />
          <circle cx="140" cy="60" r="5" fill="none" stroke="#efe9e2" strokeWidth="1.4" />
        </g>
      </svg>
      <p className="mt-6 text-xs tracking-[0.4em] text-candle/70 ltr:uppercase">{phase === "load" ? loader.label : loader.ready}</p>
    </div>
  );
}
