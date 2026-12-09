"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useContent, useLang } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Reveal from "./Reveal";

function Card({ i, title, text }: { i: number; title: string; text: string }) {
  return (
    <article className="relative h-[21rem] w-[78vw] shrink-0 overflow-hidden rounded-3xl bg-white/85 p-8 text-ink backdrop-blur-xl shadow-[0_30px_70px_-25px_rgba(0,0,0,0.5)] md:w-[26rem]">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-wine to-rose ltr:bg-gradient-to-r" />
      <p className="font-display text-8xl leading-none text-wine/15">{String(i + 1).padStart(2, "0")}</p>
      <h3 className="mt-6 font-serif text-4xl font-medium text-wine">{title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-ink/70">{text}</p>
    </article>
  );
}

// התהליך מהגפן לבקבוק: הדף "נתקע" והכרטיסים נעים הצידה תוך כדי הגלילה.
export default function Process() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { process, ui } = useContent();
  const { lang } = useLang();

  useEffect(() => {
    const el = pin.current;
    const tr = track.current;
    if (reduced || !el || !tr) return;
    const dist = () => Math.max(0, tr.offsetWidth - window.innerWidth);
    // בעברית ההתחלה מימין והכרטיסים זזים ימינה; באנגלית ההתחלה משמאל והם זזים שמאלה
    const sign = lang === "he" ? 1 : -1;
    const ctx = gsap.context(() => {
      gsap.to(tr, {
        x: () => sign * dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => "+=" + dist(),
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
          },
        },
      });
    }, el);
    return () => ctx.revert();
  }, [reduced, lang]);

  const head = (
    <div className="px-6 md:px-16">
      <p className="mb-3 text-sm tracking-[0.3em] text-white/70 ltr:uppercase">{process.eyebrow}</p>
      <h2 className="font-serif text-5xl font-medium text-white md:text-7xl">{process.title}</h2>
    </div>
  );

  if (reduced) {
    return (
      <section id="process" className="scroll-mt-4 bg-wine-deep/60 py-24 backdrop-blur-sm">
        {head}
        <div className="mt-12 grid gap-6 px-6 md:grid-cols-3 md:px-16">
          {process.steps.map((s, i) => (
            <Card key={i} i={i} {...s} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <div id="process" className="scroll-mt-0">
      <div ref={pin} className="flex h-svh flex-col justify-center gap-10 overflow-hidden bg-wine-deep/45 backdrop-blur-[3px]">
        <Reveal>{head}</Reveal>
        <div ref={track} className="flex w-max gap-6 px-6 md:gap-8 md:px-16">
          {process.steps.map((s, i) => (
            <Card key={i} i={i} {...s} />
          ))}
        </div>
        <div className="px-6 md:px-16">
          <div className="h-px w-full bg-white/25">
            <div ref={bar} className="h-[3px] -translate-y-px origin-right scale-x-0 bg-white ltr:origin-left" />
          </div>
          <p className="mt-3 text-xs tracking-[0.25em] text-white/60 ltr:uppercase">{ui.keepScrolling}</p>
        </div>
      </div>
    </div>
  );
}
