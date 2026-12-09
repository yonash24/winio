"use client";
import { useState } from "react";
import { useContent } from "@/lib/i18n";
import type { Content, WineKind } from "@/content";
import { useInView } from "@/lib/useInView";
import { scrollToTarget } from "@/lib/scroll";
import { Bottle } from "./icons";
import Reveal from "./Reveal";
import Panel from "./Panel";

const filters: ("all" | WineKind)[] = ["all", "red", "white", "rose"];

function Bar({ label, v, shown, delay }: { label: string; v: number; shown: boolean; delay: number }) {
  return (
    <div className="flex items-center gap-3 text-xs text-ink/60">
      <span className="w-14 ltr:w-16">{label}</span>
      <span className="h-1 flex-1 overflow-hidden rounded-full bg-wine/10">
        <span
          className="block h-full origin-right rounded-full bg-gradient-to-l from-wine to-rose ltr:origin-left ltr:bg-gradient-to-r transition-transform duration-[1200ms] ease-out"
          style={{ width: `${(v / 5) * 100}%`, transform: shown ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${delay}ms` }}
        />
      </span>
    </div>
  );
}

function WineCard({ w, i }: { w: Content["wines"][number]; i: number }) {
  const { winesSection: ws, ui } = useContent();
  const [ref, shown] = useInView<HTMLElement>(0.25);
  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${i * 90}ms` }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-8 shadow-[0_30px_70px_-30px_rgba(74,13,26,0.35)] transition duration-700 hover:-translate-y-2 hover:shadow-[0_40px_80px_-25px_rgba(74,13,26,0.5)] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-right scale-x-0 bg-gradient-to-l from-wine to-rose ltr:origin-left ltr:bg-gradient-to-r transition-transform duration-700 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <div className="transition-transform duration-500 group-hover:-rotate-6">
          <Bottle />
        </div>
        <span className="font-display text-5xl text-wine/25">{w.year}</span>
      </div>
      <p className="mt-6 text-xs tracking-[0.25em] text-wine ltr:uppercase">{ws.filters[w.kind]}</p>
      <h3 className="mt-1 font-serif text-3xl font-medium">{w.name}</h3>
      <p className="mt-3 leading-relaxed text-ink/65">{w.note}</p>
      <div className="mt-6 space-y-2">
        <Bar label={ws.body} v={w.body} shown={shown} delay={300} />
        <Bar label={ws.tannin} v={w.tannin} shown={shown} delay={450} />
        <Bar label={ws.acid} v={w.acid} shown={shown} delay={600} />
      </div>
      <p className="mt-5 text-sm text-ink/55">
        {ws.pairsWith} {w.pairing}
      </p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="font-serif text-2xl text-wine">₪{w.price}</span>
        <button
          onClick={() => scrollToTarget("#booking")}
          className="rounded-full border border-wine/40 px-5 py-2 text-sm text-wine transition hover:bg-wine hover:text-white"
        >
          {ws.cta} {ui.arrow}
        </button>
      </div>
    </article>
  );
}

export default function Wines() {
  const { wines, winesSection: ws } = useContent();
  const [f, setF] = useState<"all" | WineKind>("all");
  const list = wines.filter((w) => f === "all" || w.kind === f);
  return (
    <section id="wines" className="scroll-mt-4 px-4 py-12 md:px-10 md:py-20">
      <Panel>
        <Reveal className="mb-12 text-center">
          <p className="mb-4 text-sm tracking-[0.3em] text-wine ltr:uppercase">{ws.eyebrow}</p>
          <h2 className="font-serif text-5xl font-medium md:text-6xl">{ws.title}</h2>
          <span className="mx-auto mt-6 block h-px w-16 bg-wine" />
        </Reveal>
        <Reveal delay={100} className="mb-12 flex flex-wrap justify-center gap-3">
          {filters.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={`rounded-full px-6 py-2 text-sm transition duration-300 ${
                f === x ? "bg-wine text-white shadow-[0_10px_25px_-8px_rgba(138,28,51,0.7)]" : "border border-wine/25 text-wine hover:border-wine"
              }`}
            >
              {ws.filters[x]}
            </button>
          ))}
        </Reveal>
        <div key={f} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {list.map((w, i) => (
            <WineCard key={w.id} w={w} i={i} />
          ))}
        </div>
      </Panel>
    </section>
  );
}
