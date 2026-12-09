"use client";
import { useLang, useContent, type Lang } from "@/lib/i18n";

const options: { lang: Lang; label: string; className: string }[] = [
  { lang: "en", label: "EN", className: "font-display text-[0.95rem] font-semibold tracking-[0.12em]" },
  { lang: "he", label: "עב", className: "text-[0.8rem] font-medium" },
];

// מתג שפה: גלולת זכוכית עם "חלון" שגולש אל השפה הפעילה.
export default function LangToggle({ solid }: { solid: boolean }) {
  const { lang, setLang } = useLang();
  const { ui } = useContent();
  const active = options.findIndex((o) => o.lang === lang);

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={ui.langLabel}
      className={`relative grid h-9 grid-cols-2 rounded-full border p-[3px] backdrop-blur-xl transition-colors duration-500 ${
        solid
          ? "border-wine/20 bg-white/60 shadow-[0_6px_18px_-10px_rgba(138,28,51,0.5)]"
          : "border-white/30 bg-white/10 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]"
      }`}
    >
      {/* החלון שגולש */}
      <span
        aria-hidden
        className={`absolute inset-y-[3px] left-[3px] w-[calc(50%-3px)] rounded-full transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${
          solid ? "bg-wine shadow-[0_4px_12px_-4px_rgba(138,28,51,0.8)]" : "bg-white shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)]"
        }`}
        style={{ transform: `translateX(${active * 100}%)` }}
      />
      {options.map((o) => {
        const on = o.lang === lang;
        return (
          <button
            key={o.lang}
            type="button"
            lang={o.lang}
            aria-pressed={on}
            onClick={() => setLang(o.lang)}
            className={`relative z-10 flex w-10 items-center justify-center rounded-full leading-none transition-colors duration-500 ${o.className} ${
              on ? (solid ? "text-white" : "text-wine") : solid ? "text-wine/60 hover:text-wine" : "text-white/70 hover:text-white"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
