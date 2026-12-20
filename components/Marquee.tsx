"use client";
import { useContent } from "@/lib/i18n";

// פס טקסט שנע ברצף. צף על פני היין בסוף ההצפה.
export default function Marquee() {
  const { marquee } = useContent();
  const row = [...marquee, ...marquee];
  return (
    <div dir="ltr" className="overflow-hidden py-3 text-ivory">
      <div className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center font-display text-2xl italic tracking-wide [text-shadow:0_2px_16px_rgba(0,0,0,0.7)] md:text-3xl">
            <span className="px-8">{t}</span>
            <svg viewBox="0 0 10 14" className="h-3 w-3 fill-candle" aria-hidden>
              <path d="M5 0C5 0 0 6.5 0 9.2A5 5 0 0 0 10 9.2C10 6.5 5 0 5 0Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
