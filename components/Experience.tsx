"use client";
import { useEffect, useState } from "react";
import { preloadFrames } from "@/lib/frames";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Loader from "./Loader";
import CinemaScroll from "./CinemaScroll";
import ReducedFilm from "./ReducedFilm";
import { frameUrl } from "@/lib/frames";
import { film } from "@/scenes.config";
import AfterFilm from "./AfterFilm";
import Header from "./Header";
import { ScrollTrigger } from "@/lib/gsap";
import { LangProvider } from "@/lib/i18n";

export default function Experience() {
  const reduced = useReducedMotion();
  const [frames, setFrames] = useState<HTMLImageElement[] | null>(null);
  const [progress, setProgress] = useState(0);
  const ready = reduced || frames !== null;

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    preloadFrames(setProgress).then((f) => !cancelled && setFrames(f));
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [ready]);

  // אחרי שהכול נטען: חישוב מחדש של נקודות הגלילה (בגלל הגדלים של האזורים החדשים)
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <LangProvider>
      <Loader progress={progress} done={ready} />
      {ready && (
        <main>
          <Header />
          {reduced ? <ReducedFilm /> : <CinemaScroll frames={frames!} />}
          {reduced && (
            <div className="pointer-events-none fixed inset-0 z-0 bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={frameUrl(film.frameCount - 1)} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-wine-deep/55" />
            </div>
          )}
          <div className="relative z-10">
            <AfterFilm />
          </div>
        </main>
      )}
    </LangProvider>
  );
}
