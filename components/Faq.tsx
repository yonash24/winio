"use client";
import { useState } from "react";
import { useContent } from "@/lib/i18n";
import Reveal from "./Reveal";
import Panel from "./Panel";

export default function Faq() {
  const { faq, faqSection } = useContent();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-4 px-4 py-12 md:px-10 md:py-20">
     <Panel>
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-14 text-center">
          <p className="mb-4 text-sm tracking-[0.3em] text-wine ltr:uppercase">{faqSection.eyebrow}</p>
          <h2 className="font-serif text-5xl font-medium md:text-6xl">{faqSection.title}</h2>
          <span className="mx-auto mt-6 block h-px w-16 bg-wine" />
        </Reveal>
        <div className="divide-y divide-wine/15 border-y border-wine/15">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 80}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-start"
                >
                  <span className={`font-serif text-2xl transition-colors ${isOpen ? "text-wine" : ""}`}>{f.q}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-wine/40 text-xl text-wine transition-all duration-500 ${
                      isOpen ? "rotate-45 bg-wine text-white" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="pb-6 leading-loose text-ink/65">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
     </Panel>
    </section>
  );
}
