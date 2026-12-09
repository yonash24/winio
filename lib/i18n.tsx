"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { content, type Lang } from "@/content";
import { ScrollTrigger } from "@/lib/gsap";

export type { Lang };

type Ctx = { lang: Lang; dir: "rtl" | "ltr"; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "he", dir: "rtl", setLang: () => {} });

const KEY = "winio-lang";
const isLang = (v: unknown): v is Lang => v === "he" || v === "en";

// מחזיק את השפה הנוכחית. בהחלפה: המסך "נצבע בשחור" לרגע, השפה מתחלפת, והכול חוזר. כמו חיתוך בסרט.
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("he");
  const first = useRef(true);

  // שפה התחלתית: ?lang=en בכתובת, אחרת מה שנשמר בפעם הקודמת
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem(KEY);
    const initial = isLang(fromUrl) ? fromUrl : isLang(saved) ? saved : null;
    if (initial) setLangState(initial);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "he" ? "rtl" : "ltr";
    document.title = content[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content[lang].meta.description);
    localStorage.setItem(KEY, lang);
    if (first.current) {
      first.current = false;
      return;
    }
    // הגדלים של האזורים השתנו עם הטקסט: מחשבים מחדש את נקודות הגלילה
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      const html = document.documentElement;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setLangState(next);
        return;
      }
      html.classList.add("lang-fading");
      setTimeout(() => {
        setLangState(next);
        setTimeout(() => html.classList.remove("lang-fading"), 120);
      }, 320);
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, dir: lang === "he" ? "rtl" : "ltr", setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

// כל הטקסטים של השפה הנוכחית
export function useContent() {
  return content[useLang().lang];
}
