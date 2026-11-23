"use client";
import { useEffect, useState } from "react";

export default function Loader({ progress, done }: { progress: number; done: boolean }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [done]);
  if (gone) return null;
  const pct = Math.round(progress * 100);
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-white transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <h1 className="animate-float pe-[0.4em] font-display text-6xl font-medium tracking-[0.4em] text-wine">WINIO</h1>
      <div className="h-px w-60 overflow-hidden bg-wine/15" dir="ltr">
        <div className="h-full bg-gradient-to-r from-wine to-rose transition-[width] duration-150" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs tracking-[0.3em] text-wine/60">{pct}%</p>
    </div>
  );
}
