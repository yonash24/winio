"use client";
import { useEffect, useState } from "react";
import type { Content } from "@/content";

// פסי גוף / טאנינים / חמיצות (1–5) שנמלאים
export default function Bars({
  w,
  labels,
  shown,
  dark = false,
}: {
  w: Content["wines"][number];
  labels: Content["winesSection"];
  shown: boolean;
  dark?: boolean;
}) {
  // מתחילים ריק ונמלאים אחרי הציור הראשון
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!shown) return setOn(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
    return () => cancelAnimationFrame(r);
  }, [shown, w.id]);
  const rows: [string, number][] = [
    [labels.body, w.body],
    [labels.tannin, w.tannin],
    [labels.acid, w.acid],
  ];
  return (
    <dl className="space-y-2">
      {rows.map(([k, v], i) => (
        <div key={k} className={`flex items-center gap-3 text-xs ${dark ? "text-mist/70" : "text-ink/60"}`}>
          <dt className="w-16">{k}</dt>
          <dd className="flex flex-1 gap-1" aria-label={`${v}/5`}>
            {Array.from({ length: 5 }, (_, j) => (
              <span key={j} className={`h-1.5 flex-1 overflow-hidden rounded-full ${dark ? "bg-mist/15" : "bg-wine/10"}`}>
                <span
                  className="block h-full origin-right bg-gradient-to-l from-wine to-ruby transition-transform duration-500 ease-out ltr:origin-left"
                  style={{ transform: on && j < v ?"scaleX(1)" : "scaleX(0)", transitionDelay: `${i * 150 + j * 70}ms` }}
                />
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
