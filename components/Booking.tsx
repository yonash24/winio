"use client";
import { useState } from "react";
import { tours } from "@/content";
import { Clock, Phone, Pin } from "./icons";
import Reveal from "./Reveal";
import Panel from "./Panel";

const info = [
  { icon: <Pin />, k: "איפה אנחנו", v: "דרך הכרמים 1, הגליל העליון" },
  { icon: <Clock />, k: "שעות פעילות", v: "ראשון עד שישי, 10:00 עד 18:00" },
  { icon: <Phone />, k: "טלפון", v: "04-000-0000" },
];

export default function Booking({ pkg, setPkg }: { pkg: string; setPkg: (v: string) => void }) {
  const [sent, setSent] = useState(false);
  const input =
    "w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-white placeholder:text-white/55 transition focus:border-white focus:bg-white/15 focus:outline-none [color-scheme:dark]";

  return (
    <section id="booking" className="scroll-mt-4 px-4 py-12 md:px-10 md:py-20">
     <Panel tone="wine">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.3em] text-white/70">ההזמנה</p>
            <h2 className="font-serif text-5xl font-medium leading-tight md:text-7xl">בואו לטעום את הכרם</h2>
            <p className="mt-6 text-lg text-white/75">השאירו פרטים ונחזור אליכם לתיאום תוך יום עבודה.</p>
          </Reveal>
          <div className="mt-10 space-y-4">
            {info.map((x, i) => (
              <Reveal key={x.k} delay={150 + i * 120}>
                <div className="flex items-center gap-5 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 backdrop-blur-xl">
                  <span className="text-rose">{x.icon}</span>
                  <div>
                    <p className="text-xs tracking-[0.2em] text-white/60">{x.k}</p>
                    <p className="text-lg">{x.v}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={200}>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl md:p-10">
            {sent ? (
              <div className="py-10 text-center">
                <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" fill="none" stroke="#fff" strokeWidth="2.5">
                  <circle cx="26" cy="26" r="23" strokeDasharray="145" strokeDashoffset="145" className="animate-draw" />
                  <path d="M15 27l8 8 15-16" strokeDasharray="40" strokeDashoffset="40" className="animate-draw [animation-delay:0.6s]" />
                </svg>
                <p className="mt-6 font-serif text-3xl">תודה! קיבלנו את הבקשה</p>
                <p className="mt-2 text-white/70">נחזור אליכם בקרוב.</p>
                <p className="mt-6 text-xs text-white/45">(זהו דף להדגמה, שום מידע לא נשלח באמת)</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-4"
              >
                <input required className={input} placeholder="שם מלא" autoComplete="name" />
                <input required type="tel" className={input} placeholder="טלפון" autoComplete="tel" />
                <select className={input} value={pkg} onChange={(e) => setPkg(e.target.value)} aria-label="חבילה">
                  <option value="" className="text-ink">
                    בחרו חבילה
                  </option>
                  {tours.map((t) => (
                    <option key={t.name} value={t.name} className="text-ink">
                      {t.name} · ₪{t.price}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-4">
                  <input required type="date" className={input} aria-label="תאריך מועדף" />
                  <select className={input} defaultValue="2" aria-label="מספר אורחים">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="text-ink">
                        {n} אורחים
                      </option>
                    ))}
                  </select>
                </div>
                <button className="group relative mt-3 overflow-hidden rounded-full bg-white px-8 py-4 text-lg font-medium text-wine transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(255,255,255,0.45)]">
                  <span className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-wine/20 to-transparent" />
                  <span className="relative">שלחו בקשה ←</span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
     </Panel>
    </section>
  );
}
