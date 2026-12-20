"use client";
import { useEffect, useRef, useState } from "react";

// חוגת פליז: מ-1962 ועד היום. מסתובבת בגרירה, נצמדת לעשורים, ועובדת עם החיצים במקלדת.
// כיוון השעון = קדימה בזמן (גם בעברית: זו חוגה, לא שורת טקסט).
const SPAN = 100; // זווית הקצה (מעלות מהקודקוד)

export default function VintageDial({
  labels,
  value,
  onChange,
  label,
  valueText,
}: {
  labels: string[];
  value: number;
  onChange: (i: number) => void;
  label: string;
  valueText: string;
}) {
  const n = labels.length;
  const angleOf = (i: number) => -SPAN + (2 * SPAN * i) / (n - 1);
  const svg = useRef<SVGSVGElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const angle = drag ?? angleOf(value);

  const fromPointer = (e: React.PointerEvent | PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * (200 / 400);
    const a = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
    return Math.max(-SPAN, Math.min(SPAN, a));
  };
  const nearest = (a: number) => Math.round(((a + SPAN) / (2 * SPAN)) * (n - 1));

  useEffect(() => {
    if (drag === null) return;
    const move = (e: PointerEvent) => {
      const a = fromPointer(e);
      setDrag(a);
      const k = nearest(a);
      if (k !== value) onChange(k);
    };
    const up = () => setDrag(null);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  });

  const key = (e: React.KeyboardEvent) => {
    let k = value;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") k = value - 1;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") k = value + 1;
    else if (e.key === "Home") k = 0;
    else if (e.key === "End") k = n - 1;
    else return;
    e.preventDefault();
    onChange(Math.max(0, Math.min(n - 1, k)));
  };

  const ticks = Array.from({ length: 61 }, (_, i) => -150 + i * 5);
  return (
    <div className="relative select-none" dir="ltr">
      <svg
        ref={svg}
        id="vintage-dial"
        viewBox="0 0 400 400"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={n - 1}
        aria-valuenow={value}
        aria-valuetext={valueText}
        onKeyDown={key}
        onPointerDown={(e) => {
          (e.target as Element).releasePointerCapture?.(e.pointerId);
          // הקשה על מרכז הכפתור רק נותנת פוקוס; סיבוב מתחיל מהטבעת
          const r = svg.current!.getBoundingClientRect();
          if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width * 0.14) return;
          const a = fromPointer(e);
          setDrag(a);
          onChange(nearest(a));
        }}
        className="block h-auto w-full cursor-grab touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-candle focus-visible:ring-offset-4 focus-visible:ring-offset-garnet active:cursor-grabbing"
      >
        <defs>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7d394" />
            <stop offset="0.45" stopColor="#c48a3e" />
            <stop offset="0.7" stopColor="#7a5226" />
            <stop offset="1" stopColor="#e6b76a" />
          </linearGradient>
          <radialGradient id="face" cx="0.5" cy="0.4" r="0.65">
            <stop offset="0" stopColor="#2f0a14" />
            <stop offset="1" stopColor="#0e0306" />
          </radialGradient>
          <radialGradient id="knob" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ffe3ad" />
            <stop offset="0.5" stopColor="#c48a3e" />
            <stop offset="1" stopColor="#5a3a26" />
          </radialGradient>
          <path id="arcText" d="M 62 200 A 138 138 0 1 1 338 200" />
        </defs>
        {/* טבעת פליז מחורצת */}
        <circle cx="200" cy="200" r="196" fill="url(#brass)" />
        {Array.from({ length: 120 }, (_, i) => (
          <line key={i} x1="200" y1="6" x2="200" y2="16" stroke="#3a2412" strokeOpacity="0.55" strokeWidth="1.4" transform={`rotate(${i * 3} 200 200)`} />
        ))}
        <circle cx="200" cy="200" r="176" fill="url(#face)" stroke="#f2b25c" strokeOpacity="0.5" />
        {/* שנתות */}
        {ticks.map((a) => {
          const major = Math.abs(a) <= SPAN && ((a + SPAN) % ((2 * SPAN) / (n - 1)) === 0);
          return (
            <line
              key={a}
              x1="200"
              y1={major ? 32 : 36}
              x2="200"
              y2={major ? 50 : 42}
              stroke={Math.abs(a) <= SPAN ? "#f2b25c" : "#f2b25c55"}
              strokeWidth={major ? 2.4 : 1}
              transform={`rotate(${a} 200 200)`}
            />
          );
        })}
        {/* השנים על הקשת: כל אחת כפתור */}
        {labels.map((l, i) => {
          const a = (angleOf(i) * Math.PI) / 180;
          const x = 200 + Math.sin(a) * 124, y = 200 - Math.cos(a) * 124;
          const on = i === value;
          return (
            <g key={l} onPointerDown={(e) => { e.stopPropagation(); onChange(i); }} className="cursor-pointer">
              <circle cx={x} cy={y} r="24" fill="transparent" />
              <text x={x} y={y + 6} textAnchor="middle" className="font-display" fontSize={on ? 21 : 17} fill={on ? "#f2b25c" : "#efe9e2"} fillOpacity={on ? 1 : 0.6} fontStyle="italic">
                {l}
              </text>
            </g>
          );
        })}
        {/* המחוג */}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "200px 200px", transition: drag === null ? "transform 0.7s cubic-bezier(.3,1.4,.5,1)" : "none" }}>
          <path d="M200 62 L207 200 L193 200 Z" fill="#c2213f" />
          <circle cx="200" cy="200" r="46" fill="url(#knob)" stroke="#3a2412" strokeOpacity="0.5" />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="200" y1="156" x2="200" y2="164" stroke="#3a2412" strokeOpacity="0.4" transform={`rotate(${i * 15} 200 200)`} />
          ))}
          <circle cx="200" cy="200" r="8" fill="#2a0610" />
        </g>
        <text x="200" y="300" textAnchor="middle" fontSize="13" letterSpacing="5" fill="#f2b25c" fillOpacity="0.7" className="font-display">
          WINIO · VINTAGE
        </text>
      </svg>
    </div>
  );
}
