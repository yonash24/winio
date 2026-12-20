"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { film, hint, captions, cards, buttons, type T } from "@/scenes.config";
import { useLang } from "@/lib/i18n";
import { setLenis, scrollToTarget } from "@/lib/scroll";
import { GlassCard, PillButton } from "./Glass";
import { wine } from "@/lib/wine";

gsap.registerPlugin(ScrollTrigger);

type Item =
  | { kind: "hint"; from: number; to: number; text: T }
  | { kind: "caption"; from: number; to: number; text: T; sub?: T; eyebrow?: T }
  | { kind: "card"; from: number; to: number; label: T; value: T }
  | { kind: "button"; from: number; to: number; label: T; target: string; primary?: boolean };

const items: Item[] = [
  { kind: "hint", ...hint },
  ...captions.map((c) => ({ kind: "caption" as const, ...c })),
  ...cards.map((c) => ({ kind: "card" as const, ...c })),
  ...buttons.map((b) => ({ kind: "button" as const, ...b })),
];

const FADE = 0.12; // כמה גלילה לוקח להופיע או להיעלם
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function CinemaScroll({ frames }: { frames: HTMLImageElement[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const layers = useRef<(HTMLElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const vignette = useRef<HTMLDivElement>(null);
  const relayout = useRef<() => void>(() => {});
  const { lang } = useLang();

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const total = film.totalScreens;
    const last = frames.length - 1;

    const lenis = new Lenis({ lerp: 0.1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let target = 0;
    let current = 0;
    let drawn = -1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      drawn = -1;
    };

    const draw = (i: number) => {
      const img = frames[i];
      if (!img || !img.naturalWidth) return;
      // ציור במצב "מילוי מסך" עם מרכז התמונה במרכז (חשוב לנייד)
      const s = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    };

    const updateLayers = (screen: number) => {
      // הכרטיסיות נכנסות מהצד של תחילת השורה: מימין בעברית, משמאל באנגלית
      const side = document.documentElement.dir === "ltr" ? -1 : 1;
      items.forEach((it, i) => {
        const el = layers.current[i];
        if (!el) return;
        const inT = it.from <= 0 ? 1 : clamp((screen - it.from) / FADE, 0, 1);
        const outT = it.to >= total ? 1 : clamp((it.to - screen) / FADE, 0, 1);
        const o = Math.min(inT, outT);
        const e = 1 - Math.pow(1 - o, 3); // easing: ease-out
        el.style.opacity = String(o);
        if (it.kind === "caption") {
          el.style.transform = `translateY(${(1 - e) * 32}px)`;
          el.style.filter = o >= 1 ? "none" : `blur(${(1 - e) * 12}px)`;
        } else if (it.kind === "card") {
          el.style.transform = `translateX(${side * (1 - e) * 48}px)`;
        } else if (it.kind === "button") {
          el.style.transform = `translateY(${(1 - e) * 24}px) scale(${0.94 + 0.06 * e})`;
        }
        el.style.visibility = o > 0 ? "visible" : "hidden";
        el.style.pointerEvents = it.kind === "button" && o > 0.5 ? "auto" : "none";
      });
    };

    const render = () => {
      // אחרי שהסרט נגמר: #pour. ההצפה (WineFlood) מציירת את אותו פריים ומעליו את היין,
      // והוויניטה של הסרט נעלמת. בלי WebGL: מעבר רך לגרנט, והגלים הסטטיים ב-CSS.
      const vh = window.innerHeight;
      const pr = pourEl?.getBoundingClientRect();
      const P = pr ? clamp((vh - pr.top) / pr.height, 0, 1) : 0;
      if (!wine.live) wine.pour = P;
      if (vignette.current) vignette.current.style.opacity = String(1 - clamp((P - 0.3) / 0.4, 0, 1));
      // הכיתובים והכפתור האחרון של הסרט נעלמים ברגע שהיין מתחיל לזוז, וחוזרים בגלילה אחורה
      if (stage.current) {
        const so = 1 - clamp((P - 0.01) / 0.06, 0, 1);
        stage.current.style.opacity = String(so);
        stage.current.style.visibility = so > 0 ? "visible" : "hidden";
      }
      if (dim.current) dim.current.style.opacity = wine.live ? "0" : String(0.9 * clamp((P - 0.15) / 0.75, 0, 1));
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.0004) current = target;
      const idx = Math.round(current * last);
      if (idx !== drawn) {
        draw(idx);
        drawn = idx;
      }
    };

    let pourEl = document.getElementById("pour");
    const findPour = setInterval(() => (pourEl = document.getElementById("pour")), 1000);
    resize();
    window.addEventListener("resize", resize);
    gsap.ticker.add(render);

    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        target = self.progress;
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        updateLayers(self.progress * total);
      },
    });
    target = current = st.progress;
    updateLayers(st.progress * total);
    relayout.current = () => updateLayers(st.progress * total);

    return () => {
      st.kill();
      clearInterval(findPour);
      gsap.ticker.remove(render);
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", resize);
      lenis.destroy();
      setLenis(null);
    };
  }, [frames]);

  // אחרי החלפת שפה: הכרטיסיות צריכות לבוא מהצד השני
  useEffect(() => relayout.current(), [lang]);

  return (
    <>
      {/* רקע קבוע: הסרט נשאר מאחורי כל הדף, ובסופו נעצר על הכוס */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-ink">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      </div>
      {/* מעל ה-WebGL (z-1) ומתחת לתוכן: הוויניטה של הסרט */}
      <div className="pointer-events-none fixed inset-0 z-[2]">
        <div ref={vignette} className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.6)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/60" />
        </div>
        <div ref={dim} className="absolute inset-0 bg-gradient-to-b from-ink/80 via-garnet/90 to-garnet opacity-0" />
      </div>

    <div ref={wrap} style={{ height: `${(film.totalScreens + 1) * 100}svh` }} className="relative z-10">
      <div ref={stage} className="sticky top-0 h-svh w-full overflow-hidden">
        {/* פס התקדמות דק של הסרט */}
        <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-white/10">
          <div ref={bar} className="h-full origin-right scale-x-0 bg-gradient-to-l from-rose to-wine ltr:origin-left ltr:bg-gradient-to-r" />
        </div>

        {items.map((it, i) => {
          const setRef = (el: HTMLElement | null) => {
            layers.current[i] = el;
          };
          switch (it.kind) {
            case "hint":
              return (
                <div key={i} className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
                  <div ref={setRef} className="flex flex-col items-center gap-3 text-xs tracking-[0.35em] text-white/85 ltr:uppercase">
                    {it.text[lang]}
                    <span className="relative h-12 w-px overflow-hidden bg-white/25">
                      <span className="absolute inset-x-0 top-0 h-5 animate-drop bg-white" />
                    </span>
                  </div>
                </div>
              );
            case "caption": {
              const brand = it.text.en === "WINIO";
              return (
                <div key={i} className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
                  <div ref={setRef} className="text-center [text-shadow:0_4px_40px_rgba(0,0,0,0.65)]">
                    {it.eyebrow && (
                      <p className="mb-5 flex items-center justify-center gap-4 text-xs tracking-[0.25em] text-white/85 ltr:uppercase md:text-sm">
                        <span className="h-px w-8 bg-rose md:w-12" />
                        {it.eyebrow[lang]}
                        <span className="h-px w-8 bg-rose md:w-12" />
                      </p>
                    )}
                    <p
                      className={
                        brand
                          ? "pe-[0.35em] font-display text-7xl font-medium tracking-[0.35em] text-white md:text-[10rem] md:leading-none"
                          : "font-serif text-4xl font-medium leading-[1.15] text-white md:text-7xl"
                      }
                    >
                      {it.text[lang]}
                    </p>
                    {it.sub && (
                      <p className="mt-6 text-lg font-light tracking-[0.15em] text-white/90 md:text-2xl">{it.sub[lang]}</p>
                    )}
                  </div>
                </div>
              );
            }
            case "card":
              return (
                <div key={i} className="pointer-events-none absolute start-4 top-20 md:start-10 md:top-28">
                  <div ref={setRef}>
                    <GlassCard label={it.label[lang]} value={it.value[lang]} />
                  </div>
                </div>
              );
            case "button":
              return (
                <div key={i} className="pointer-events-none absolute inset-x-0 bottom-[10vh] flex justify-center">
                  <div ref={setRef}>
                    <PillButton primary={it.primary} onClick={() => scrollToTarget(it.target)}>
                      {it.label[lang]}
                    </PillButton>
                  </div>
                </div>
              );
          }
        })}
      </div>
    </div>
    </>
  );
}
