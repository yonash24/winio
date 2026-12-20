"use client";
import { useState } from "react";

// אבני בניין משותפות לסקשנים: כותרת עליונה, תמונה רספונסיבית, וגל סטטי (כשאין WebGL / הפחתת תנועה)

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs tracking-[0.35em] text-candle ltr:uppercase md:text-sm ${className}`}>
      <span className="h-px w-8 bg-ruby" aria-hidden />
      {children}
    </p>
  );
}

type ImgProps = {
  name: string; // למשל "story/family-1962"
  alt: string;
  className?: string;
  sizes?: string;
  style?: React.CSSProperties;
  eager?: boolean;
};

// WebP ב-640/1280/1920. אם הקובץ חסר: placeholder מעוצב עם שם הקובץ
export function Img({ name, alt, className = "", sizes = "100vw", style, eager }: ImgProps) {
  const [missing, setMissing] = useState(false);
  if (missing)
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-garnet to-wine-deep text-xs text-mist/60 ${className}`} style={style}>
        {name}
      </div>
    );
  const src = (w: number) => `/images/${name}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(1280)}
      srcSet={`${src(640)} 640w, ${src(1280)} 1280w, ${src(1920)} 1920w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setMissing(true)}
      className={className}
      style={style}
    />
  );
}

// הגרסה הסטטית של היין: גרדיאנט גרנט עם קצה גל קבוע בגובה המפלס, וקו רובי.
// מוצג רק כשאין הצפה חיה (html בלי fx-live).
export function WaveBg({ level }: { level: number }) {
  if (level <= 0) return null;
  return (
    <div aria-hidden className="wine-static pointer-events-none absolute inset-x-0 bottom-0 -z-10" style={{ height: `${Math.min(level, 1) * 100}%` }}>
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 -top-[39px] h-10 w-full">
        <path d="M0 22 C 180 6 360 34 540 20 S 900 4 1080 18 S 1320 30 1440 16 V40 H0Z" fill="#5b0d1f" />
        <path d="M0 22 C 180 6 360 34 540 20 S 900 4 1080 18 S 1320 30 1440 16" fill="none" stroke="#c2213f" strokeWidth="2" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-[#5b0d1f] via-garnet to-[#12030a]" />
    </div>
  );
}
