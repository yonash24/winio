"use client";
import { useEffect, useId, useState } from "react";
import { useContent, useLang } from "@/lib/i18n";
import { business } from "@/content";
import { submitLead, isIsraeliPhone } from "@/lib/leads";
import { Eyebrow } from "./ui";

export const waLink = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

type Errors = Partial<Record<"name" | "phone" | "date" | "form", string>>;

// ההזמנה: היין מתכנס לכוס אחת מלאה לצד הטופס (data-glass-anchor), והטופס על זכוכית כהה
export default function Booking({ pkg, setPkg }: { pkg: string; setPkg: (v: string) => void }) {
  const { booking: b, tours, gifts, ui } = useContent();
  const { lang } = useLang();
  const uid = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [err, setErr] = useState<Errors>({});
  const [crate, setCrate] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<{ name: string; date: string; pkg: string } | null>(null);

  // מהארגז ומהמועדון
  useEffect(() => {
    const c = (e: Event) => {
      const list = (e as CustomEvent).detail as string[];
      setCrate(list);
      setPkg("gift");
      setNote(b.giftList(list.join(", ")));
    };
    const club = () => {
      setPkg("club");
    };
    window.addEventListener("winio:crate", c);
    window.addEventListener("winio:club", club);
    return () => {
      window.removeEventListener("winio:crate", c);
      window.removeEventListener("winio:club", club);
    };
  }, [b, setPkg]);

  const pkgName = (id: string) =>
    id === "gift" ? b.gift : id === "club" ? gifts.club.title : tours.find((t) => t.id === id)?.name ?? "";

  const today = new Date().toISOString().slice(0, 10);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const date = String(fd.get("date") || "");
    const next: Errors = {};
    if (name.length < 2) next.name = b.errName;
    if (!isIsraeliPhone(phone)) next.phone = b.errPhone;
    if (!date || date < today) next.date = b.errDate;
    setErr(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setState("sending");
    const r = await submitLead({ name, phone, date, pkg, guests: Number(fd.get("guests")), note, crate, lang });
    if (r.ok) {
      setDone({ name, date, pkg: pkgName(pkg) });
      setState("sent");
    } else {
      setErr({ form: b.errGeneric });
      setState("idle");
    }
  };

  const field = "peer w-full border-b border-ivory/25 bg-transparent px-1 pb-2.5 pt-6 text-lg text-ivory outline-none transition placeholder:text-transparent focus:border-candle [color-scheme:dark]";
  const lab = "pointer-events-none absolute start-1 top-6 text-mist/55 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-candle peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs";
  const fixedLab = "absolute start-1 top-0 text-xs text-mist/55";
  const msg = (k: keyof Errors) => err[k] && <p id={`${uid}-${k}`} className="mt-1.5 text-sm text-rose">{err[k]}</p>;
  const wa = waLink(b.waMsg(pkgName(pkg)));
  const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString(lang === "he" ? "he-IL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section id="booking" data-wine="0.3" className="relative scroll-mt-16 px-5 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        {/* העוגן של הכוס האחרונה (WebGL מצייר אותה כאן) */}
        <div className="relative order-first flex flex-col items-center md:order-none">
          <div data-glass-anchor className="h-[35svh] w-full md:h-[68svh]" aria-hidden>
            <svg viewBox="0 0 200 460" className="wine-static mx-auto h-full" aria-hidden>
              <path d="M40 20 C 20 120, 30 200, 100 240 C 170 200, 180 120, 160 20 Z" fill="none" stroke="#faf7f2" strokeOpacity="0.5" strokeWidth="2" />
              <path d="M33 120 C 40 190, 70 225, 100 232 C 130 225, 160 190, 167 120 Z" fill="#5b0d1f" />
              <path d="M33 120 H167" stroke="#c2213f" strokeWidth="2" />
              <path d="M100 240 V410 M55 420 H145" stroke="#faf7f2" strokeOpacity="0.5" strokeWidth="2" />
            </svg>
          </div>
          <div className="mt-6 w-full space-y-3 text-center md:text-start">
            {b.info.map((x) => (
              <p key={x.k} className="text-mist/75">
                <span className="me-2 text-xs tracking-[0.25em] text-candle/80 ltr:uppercase">{x.k}</span>
                {x.k === b.info[2].k ? (
                  <a href={`tel:${business.phoneIntl}`} dir="ltr" className="text-ivory underline-offset-4 hover:underline">
                    {x.v}
                  </a>
                ) : (
                  x.v
                )}
              </p>
            ))}
          </div>
        </div>

        <div>
          <Eyebrow className="mb-4">{b.eyebrow}</Eyebrow>
          <h2 className="font-serif text-5xl font-medium leading-tight text-ivory md:text-7xl">{b.title}</h2>
          <p className="mt-4 text-lg text-mist/75">{b.lead}</p>

          <div className="relative mt-8 border border-ivory/15 bg-ink/55 p-6 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl md:p-10">
            {state === "sent" && done ? (
              <div className="py-4 text-center" role="status">
                {/* תווית "שמורה לכם כוס" */}
                <div className="relative mx-auto max-w-sm">
                  <svg viewBox="0 0 320 400" className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" aria-hidden preserveAspectRatio="none">
                    <rect x="2" y="2" width="316" height="396" rx="6" fill="none" stroke="#c2213f" strokeWidth="2.5" pathLength="100" strokeDasharray="100" strokeDashoffset="100" className="animate-draw" style={{ animationDuration: "1.6s" }} />
                  </svg>
                  <div className="label-paper px-8 py-10 text-ink">
                    <p className="font-display text-sm tracking-[0.5em] text-wine">WINIO</p>
                    <div className="mx-auto mt-3 h-px w-14 bg-wine/40" />
                    <p className="mt-6 font-serif text-3xl leading-tight">{b.reserved}</p>
                    <p className="mt-6 font-display text-3xl italic text-wine">{done.name}</p>
                    <p className="mt-2 text-ink/70">{fmtDate(done.date)}</p>
                    {done.pkg && <p className="mt-1 text-ink/70">{done.pkg}</p>}
                    <p className="mt-6 text-sm text-ink/60">{b.soon}</p>
                  </div>
                </div>
                <p className="mt-8 text-xs text-mist/50">{b.demo}</p>
                <button onClick={() => (setState("idle"), setDone(null))} className="mt-4 min-h-11 text-sm text-candle underline-offset-4 hover:underline">
                  {b.again}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2" aria-busy={state === "sending"}>
                <div className="relative">
                  <input id={`${uid}-n`} name="name" placeholder=" " autoComplete="name" className={field} aria-invalid={!!err.name} aria-describedby={err.name ? `${uid}-name` : undefined} />
                  <label htmlFor={`${uid}-n`} className={lab}>{b.name}</label>
                  {msg("name")}
                </div>
                <div className="relative">
                  <input id={`${uid}-p`} name="phone" type="tel" inputMode="tel" placeholder=" " autoComplete="tel" className={field} dir="ltr" style={{ textAlign: lang === "he" ? "right" : "left" }} aria-invalid={!!err.phone} aria-describedby={err.phone ? `${uid}-phone` : undefined} />
                  <label htmlFor={`${uid}-p`} className={lab}>{b.phone}</label>
                  {msg("phone")}
                </div>
                <div className="relative md:col-span-2">
                  <select id={`${uid}-k`} name="pkg" value={pkg} onChange={(e) => setPkg(e.target.value)} className={field}>
                    <option value="" className="bg-ink">{b.pickPkg}</option>
                    {tours.map((t) => (
                      <option key={t.id} value={t.id} className="bg-ink">
                        {t.name} · ₪{t.price}
                      </option>
                    ))}
                    <option value="gift" className="bg-ink">{b.gift}</option>
                    <option value="club" className="bg-ink">{gifts.club.title}</option>
                  </select>
                  <label htmlFor={`${uid}-k`} className={fixedLab}>{b.pkg}</label>
                </div>
                <div className="relative">
                  <input id={`${uid}-d`} name="date" type="date" min={today} className={field} aria-invalid={!!err.date} aria-describedby={err.date ? `${uid}-date` : undefined} />
                  <label htmlFor={`${uid}-d`} className={fixedLab}>{b.date}</label>
                  {msg("date")}
                </div>
                <div className="relative">
                  <select id={`${uid}-g`} name="guests" defaultValue="2" className={field}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                      <option key={n} value={n} className="bg-ink">
                        {b.guestsN(n)}
                      </option>
                    ))}
                  </select>
                  <label htmlFor={`${uid}-g`} className={fixedLab}>{b.guests}</label>
                </div>
                <div className="relative md:col-span-2">
                  <textarea id={`${uid}-t`} name="note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={b.notePh} className={`${field} resize-none placeholder:text-mist/30`} />
                  <label htmlFor={`${uid}-t`} className={fixedLab}>{b.note}</label>
                </div>
                <div className="md:col-span-2" aria-live="assertive">
                  {msg("form")}
                </div>
                <button
                  disabled={state === "sending"}
                  className="group relative min-h-14 overflow-hidden rounded-full bg-wine px-8 text-lg font-medium text-ivory shadow-[0_16px_40px_-12px_rgba(194,33,63,0.9)] transition hover:-translate-y-0.5 hover:bg-ruby disabled:opacity-70 md:col-span-2"
                >
                  <span className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-ivory/25 to-transparent" />
                  <span className="relative">{state === "sending" ? b.sending : `${b.submit} ${ui.arrow}`}</span>
                </button>
              </form>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/20 px-5 text-ivory transition hover:border-[#25d366] hover:text-[#7ff0a8]">
              <WaIcon />
              {b.whatsappCta}
            </a>
            <a href={`tel:${business.phoneIntl}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/20 px-5 text-ivory transition hover:border-candle hover:text-candle">
              <PhoneIcon />
              {b.callCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  );
}
