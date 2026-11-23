"use client";
import { useState } from "react";
import { storyText, stats } from "@/content";
import { scrollToTop } from "@/lib/scroll";
import Reveal from "./Reveal";
import Panel from "./Panel";
import Marquee from "./Marquee";
import ScrollWords from "./ScrollWords";
import CountUp from "./CountUp";
import ParallaxBand from "./ParallaxBand";
import Process from "./Process";
import Wines from "./Wines";
import Tours from "./Tours";
import Testimonials from "./Testimonials";
import Faq from "./Faq";
import Booking from "./Booking";

export default function AfterFilm() {
  const [pkg, setPkg] = useState("");
  return (
    <div>
      <Marquee />

      {/* הסיפור: רקע לבן, המילים נדלקות בגלילה */}
      <section id="story" className="scroll-mt-4 px-4 py-12 md:px-10 md:py-20">
       <Panel>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="mb-6 text-sm tracking-[0.3em] text-wine">הסיפור שלנו</p>
          </Reveal>
          <ScrollWords text={storyText} className="font-serif text-3xl leading-[1.6] md:text-5xl md:leading-[1.5]" />
        </div>
        <div className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="rounded-3xl border border-wine/10 bg-white/70 py-8 text-center shadow-[0_25px_60px_-30px_rgba(74,13,26,0.35)]">
                <p className="font-display text-5xl text-wine md:text-6xl">
                  <CountUp value={s.value} plain={s.plain} />
                </p>
                <p className="mt-2 text-sm text-ink/60">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
       </Panel>
      </section>

      <ParallaxBand
       
        eyebrow="העבודה בכרם"
        title="כל בקבוק מתחיל ביד אחת"
        facts={[
          { k: "קטיף", v: "ידני, כל בוקר" },
          { k: "גפנים", v: "בנות 40 שנה ויותר" },
          { k: "יישון", v: "אלון צרפתי, 18 חודשים" },
        ]}
      />

      <Process />
      <Wines />
      <Tours onPick={setPkg} />
      <Testimonials />
      <Faq />
      <Booking pkg={pkg} setPkg={setPkg} />

      <footer className="bg-ink/90 px-6 py-14 text-center text-white">
        <button onClick={scrollToTop} className="pe-[0.5em] font-display text-3xl tracking-[0.5em]">
          WINIO
        </button>
        <p className="mt-4 text-sm text-white/55">כרם משפחתי מאז 1962</p>
        <p className="mt-8 text-xs text-white/30">פרויקט להדגמה · כל הפרטים והמחירים בדויים</p>
      </footer>
    </div>
  );
}
