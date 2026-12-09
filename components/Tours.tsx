"use client";
import { useContent } from "@/lib/i18n";
import { scrollToTarget } from "@/lib/scroll";
import { Check } from "./icons";
import Reveal from "./Reveal";
import Panel from "./Panel";

export default function Tours({ onPick }: { onPick: (id: string) => void }) {
  const { tours, toursSection: ts, ui } = useContent();
  return (
    <section id="tours" className="scroll-mt-4 px-4 py-12 md:px-10 md:py-20">
      <Panel>
        <Reveal className="mb-16 text-center">
          <p className="mb-4 text-sm tracking-[0.3em] text-wine ltr:uppercase">{ts.eyebrow}</p>
          <h2 className="font-serif text-5xl font-medium md:text-6xl">{ts.title}</h2>
          <span className="mx-auto mt-6 block h-px w-16 bg-wine" />
        </Reveal>
        <div className="grid items-center gap-8 md:grid-cols-3">
          {tours.map((t, i) => (
            <Reveal key={t.id} delay={i * 150}>
              <article
                className={`relative flex flex-col rounded-3xl p-10 transition duration-500 hover:-translate-y-2 ${
                  t.featured
                    ? "bg-gradient-to-b from-wine to-wine-deep text-white shadow-[0_40px_90px_-25px_rgba(138,28,51,0.7)] md:py-14"
                    : "border border-wine/15 bg-white shadow-[0_25px_60px_-30px_rgba(74,13,26,0.3)]"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-medium text-wine shadow-lg rtl:translate-x-1/2 ltr:uppercase ltr:tracking-[0.15em]">
                    {ts.popular}
                  </span>
                )}
                <p className={`text-sm ${t.featured ? "text-white/70" : "text-ink/55"}`}>{t.duration}</p>
                <h3 className="mt-2 font-serif text-3xl font-medium">{t.name}</h3>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-6xl">₪{t.price}</span>
                  <span className={`text-sm ${t.featured ? "text-white/70" : "text-ink/55"}`}>{ts.perPerson}</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {t.items.map((x) => (
                    <li key={x} className="flex items-center gap-3">
                      <Check className={`h-5 w-5 shrink-0 ${t.featured ? "text-rose" : "text-wine"}`} />
                      {x}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    onPick(t.id);
                    scrollToTarget("#booking");
                  }}
                  className={`mt-10 rounded-full px-8 py-3.5 font-medium transition duration-300 hover:-translate-y-0.5 ${
                    t.featured ? "bg-white text-wine hover:shadow-[0_12px_30px_-8px_rgba(255,255,255,0.5)]" : "bg-wine text-white hover:bg-[#a82340]"
                  }`}
                >
                  {ts.cta} {ui.arrow}
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </Panel>
    </section>
  );
}
