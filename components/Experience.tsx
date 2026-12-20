"use client";
import { useEffect, useState } from "react";
import { startFrames, frameUrl } from "@/lib/frames";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { film } from "@/scenes.config";
import { ScrollTrigger } from "@/lib/gsap";
import { LangProvider } from "@/lib/i18n";
import Loader from "./Loader";
import CinemaScroll from "./CinemaScroll";
import ReducedFilm from "./ReducedFilm";
import AfterFilm from "./AfterFilm";
import Header from "./Header";
import WineFlood from "./WineFlood";
import MobileBar from "./MobileBar";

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
    // הגלילה נפתחת כש-70% מהפריימים נטענו; השאר ממשיכים ברקע
    const imgs = startFrames((p) => {
      if (cancelled) return;
      setProgress(p);
      if (p >= 0.7) setFrames(imgs);
    });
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
          {!reduced && frames && <WineFlood frame={frames[frames.length - 1]} />}
          {reduced && (
            <div className="pointer-events-none fixed inset-0 z-0 bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={frameUrl(film.frameCount - 1)} alt="" className="h-full w-full object-cover opacity-30 blur-md" />
            </div>
          )}
          <div className="relative z-10">
            <AfterFilm reduced={reduced} />
          </div>
          <MobileBar />
        </main>
      )}
    </LangProvider>
  );
}
