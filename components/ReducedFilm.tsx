"use client";
import { film, captions, cards, buttons } from "@/scenes.config";
import { frameUrl } from "@/lib/frames";
import { scrollToTarget } from "@/lib/scroll";
import { GlassCard, PillButton } from "./Glass";
import { useLang } from "@/lib/i18n";

// גרסה למי שביקש פחות תנועה: תמונות רגילות וטקסט, בלי סרט שרץ עם הגלילה.
export default function ReducedFilm() {
  const { lang } = useLang();
  return (
    <div>
      {captions.map((c, i) => {
        const mid = (c.from + c.to) / 2;
        const frame = Math.min(film.frameCount - 1, Math.round((mid / film.totalScreens) * (film.frameCount - 1)));
        const card = cards.find((k) => k.from >= c.from - 0.2 && k.from < c.to);
        const btn = buttons.find((b) => b.from >= c.from - 0.2 && b.from < c.to);
        const brand = c.text.en === "WINIO";
        return (
          <section key={i} className="relative flex min-h-svh items-center justify-center overflow-hidden bg-ink px-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={frameUrl(frame)} alt="" loading={i === 0 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative flex flex-col items-center gap-6">
              {c.eyebrow && <p className="text-sm tracking-[0.25em] text-white/80 ltr:uppercase">{c.eyebrow[lang]}</p>}
              <p
                className={
                  brand
                    ? "pe-[0.35em] font-display text-7xl font-medium tracking-[0.35em] text-white"
                    : "font-serif text-4xl font-medium text-white md:text-6xl"
                }
              >
                {c.text[lang]}
              </p>
              {c.sub && <p className="text-lg font-light tracking-[0.15em] text-white/90">{c.sub[lang]}</p>}
              {card && <GlassCard label={card.label[lang]} value={card.value[lang]} />}
              {btn && (
                <PillButton primary={btn.primary} onClick={() => scrollToTarget(btn.target)}>
                  {btn.label[lang]}
                </PillButton>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
