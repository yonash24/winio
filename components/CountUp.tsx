"use client";
import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";
import { useLang } from "@/lib/i18n";

// מספר שסופר מ-0 עד הערך כשמגיעים אליו.
export default function CountUp({ value, plain = false }: { value: number; plain?: boolean }) {
  const { lang } = useLang();
  const [ref, shown] = useInView<HTMLSpanElement>(0.5);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1800, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [shown, value]);
  return (
    <span ref={ref}>{plain ? n : n.toLocaleString(lang === "he" ? "he-IL" : "en-US")}</span>
  );
}
