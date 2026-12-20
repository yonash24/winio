"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";

// מערבלים את הכוס: גוררים במעגלים, היין מטפס על הדופן לפי המהירות הזוויתית,
// וכשמפסיקים הוא יורד ומשאיר "רגליים" שזולגות לאט. מתוך הכוס עולים הניחוחות.

const W = 400, H = 540, CX = 200;
const RIM = 70, RIMW = 118, BELLY = 245, BELLYW = 150, BOTTOM = 385;
const bowlW = (y: number) => {
  if (y < BELLY) {
    const t = Math.min(1, Math.max(0, (y - RIM) / (BELLY - RIM)));
    return RIMW + (BELLYW - RIMW) * t * t * (3 - 2 * t);
  }
  const d = Math.min(1, (y - BELLY) / (BOTTOM - BELLY));
  return BELLYW * Math.sqrt(Math.max(0, 1 - d * d));
};

const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

export type SwirlHandle = { auto: () => void; sip: () => void; refill: () => void };

type Props = {
  color: string;
  aromas: string[];
  label: string;
  reduced: boolean;
  onTurns: (turns: number) => void;
  onAroma: () => void;
  onSip: (level: number) => void;
};

export default forwardRef<SwirlHandle, Props>(function Swirl({ color, aromas, label, reduced, onTurns, onAroma, onSip }, ref) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const smoke = useRef<HTMLDivElement>(null);
  const st = useRef({
    omega: 0, // מהירות זוויתית (רדיאנים לשנייה)
    phase: 0,
    climb: 0,
    peak: 0,
    turns: 0,
    level: 262, // גובה היין במנוחה
    levelTarget: 262,
    drag: null as null | { a: number; t: number },
    auto: 0,
    aromaT: 0,
    aromaI: 0,
    legs: [] as { x: number; y: number; len: number; v: number; life: number; w: number }[],
    color: hex(color),
    colorT: hex(color),
  });
  const props = useRef({ aromas, onTurns, onAroma, onSip });
  props.current = { aromas, onTurns, onAroma, onSip };

  useEffect(() => {
    st.current.colorT = hex(color);
    st.current.aromaI = 0;
    smoke.current?.replaceChildren();
  }, [color]);

  useImperativeHandle(ref, () => ({
    auto: () => {
      st.current.auto = 2 * Math.PI * 2; // שני סיבובים
    },
    sip: () => {
      const s = st.current;
      s.levelTarget = Math.min(BOTTOM - 40, s.levelTarget + 34);
      props.current.onSip(s.levelTarget);
    },
    refill: () => {
      st.current.levelTarget = 262;
    },
  }));

  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    const s = st.current;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.scale(dpr, dpr);

    const spawnAroma = () => {
      const list = props.current.aromas;
      if (!smoke.current || !list.length) return;
      const word = list[s.aromaI % list.length];
      s.aromaI++;
      const el = document.createElement("span");
      el.textContent = word;
      el.className = "absolute font-display italic text-mist whitespace-nowrap";
      el.style.fontSize = `${22 + Math.random() * 14}px`;
      el.style.left = `${30 + Math.random() * 40}%`;
      el.style.top = "40%";
      el.style.textShadow = "0 0 18px rgba(242,178,92,0.6)";
      smoke.current.appendChild(el);
      gsap.fromTo(
        el,
        { y: 0, x: 0, opacity: 0, filter: "blur(8px)", xPercent: -50 },
        {
          keyframes: [
            { y: -70, x: (Math.random() - 0.5) * 60, opacity: 0.95, filter: "blur(0px)", duration: 1.3, ease: "sine.out" },
            { y: -160, x: (Math.random() - 0.5) * 140, opacity: 0, filter: "blur(6px)", duration: 1.8, ease: "sine.in" },
          ],
          onComplete: () => el.remove(),
        }
      );
      props.current.onAroma();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const [r, g, b] = s.color;
      const lev = s.level;
      const k = Math.min(1, s.climb / 120);
      const lean = Math.sin(s.phase) * s.climb * 0.55;
      const surf = (x: number) => {
        const u = (x - CX) / bowlW(lev);
        return lev + s.climb * 0.3 - s.climb * u * u - lean * u + Math.sin(x * 0.05 + t * 2) * (1.2 + 3 * k);
      };
      // היין: מצולע שנחתך לפי הקערה
      ctx.save();
      ctx.beginPath();
      for (let y = RIM; y <= BOTTOM; y += 4) ctx.lineTo(CX - bowlW(y) + 4, y);
      for (let y = BOTTOM; y >= RIM; y -= 4) ctx.lineTo(CX + bowlW(y) - 4, y);
      ctx.closePath();
      ctx.clip();
      // שכבה דקה של יין שנשארת על הדופן אחרי המערבול, ונעלמת לאט
      if (s.peak > 30 && s.legs.length) {
        const top = s.level - s.peak * 0.9;
        const coat = ctx.createLinearGradient(0, top, 0, s.level);
        coat.addColorStop(0, `rgba(${r},${g},${b},0)`);
        coat.addColorStop(0.25, `rgba(${r},${g},${b},0.1)`);
        coat.addColorStop(1, `rgba(${r},${g},${b},0.2)`);
        ctx.fillStyle = coat;
        ctx.fillRect(0, top, W, s.level - top + 2);
      }
      // רגליים: זולגות על הזכוכית מעל היין
      for (const l of s.legs) {
        const a = 0.55 * Math.min(1, l.life * 1.4);
        const grad = ctx.createLinearGradient(0, l.y, 0, l.y + l.len);
        grad.addColorStop(0, `rgba(${r},${g},${b},${a * 0.25})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},${a})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = l.w;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + Math.sin(l.y * 0.07) * 1.5, l.y + l.len);
        ctx.stroke();
        // ברק דק לאורך הרגל: הזכוכית רטובה
        ctx.strokeStyle = `rgba(255,228,205,${a * 0.35})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(l.x - l.w * 0.25, l.y + 4);
        ctx.lineTo(l.x - l.w * 0.25 + Math.sin(l.y * 0.07) * 1.5, l.y + l.len - 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, a * 1.3)})`;
        ctx.beginPath();
        ctx.arc(l.x + Math.sin(l.y * 0.07) * 1.5, l.y + l.len, l.w * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      // הגוף
      ctx.beginPath();
      ctx.moveTo(0, BOTTOM + 10);
      for (let x = CX - BELLYW - 4; x <= CX + BELLYW + 4; x += 4) ctx.lineTo(x, surf(x));
      ctx.lineTo(W, BOTTOM + 10);
      ctx.closePath();
      const body = ctx.createLinearGradient(0, lev - 80, 0, BOTTOM);
      body.addColorStop(0, `rgba(${Math.min(255, r * 1.6)},${Math.min(255, g * 1.5)},${Math.min(255, b * 1.5)},0.92)`);
      body.addColorStop(0.35, `rgba(${r},${g},${b},0.94)`);
      body.addColorStop(1, `rgba(${r * 0.45},${g * 0.4},${b * 0.45},0.97)`);
      ctx.fillStyle = body;
      ctx.fill();
      // פני השטח: אליפסה בהירה (רואים אותם קצת מלמעלה)
      ctx.beginPath();
      const ew = bowlW(lev) - 6;
      for (let x = CX - ew; x <= CX + ew; x += 4) ctx.lineTo(x, surf(x));
      for (let x = CX + ew; x >= CX - ew; x -= 4) {
        const u = (x - CX) / ew;
        ctx.lineTo(x, surf(x) + 16 * Math.sqrt(Math.max(0, 1 - u * u)) * (1 - k * 0.5));
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(${Math.min(255, r * 1.9 + 30)},${Math.min(255, g * 1.8 + 20)},${Math.min(255, b * 1.8 + 25)},0.55)`;
      ctx.fill();
      // מניסקוס
      ctx.strokeStyle = "rgba(255,225,200,0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = CX - ew; x <= CX + ew; x += 4) ctx.lineTo(x, surf(x));
      ctx.stroke();
      // אור נר דרך היין
      const glow = ctx.createRadialGradient(CX - 40, lev + 70, 5, CX - 40, lev + 70, 120);
      glow.addColorStop(0, "rgba(242,178,92,0.28)");
      glow.addColorStop(1, "rgba(242,178,92,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, lev - 40, W, BOTTOM);
      ctx.restore();
    };

    if (reduced) {
      s.climb = 50;
      s.phase = 1.2;
      for (let i = 0; i < 9; i++) s.legs.push({ x: CX - 110 + i * 27, y: 150 + (i % 3) * 8, len: 40 + (i % 4) * 14, v: 0, life: 0.8, w: 2.4 });
      draw(0);
      return;
    }

    let raf = 0, last = performance.now(), t = 0, visible = true, prevClimb = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(c);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      if (!visible) return;
      t += dt;
      // סיבוב אוטומטי ("ערבלו בשבילי")
      if (s.auto > 0) {
        const w = 9;
        s.omega += (w - s.omega) * Math.min(1, dt * 4);
        s.auto -= Math.abs(s.omega) * dt;
      } else if (!s.drag) s.omega *= Math.exp(-dt * 1.6);
      s.phase += s.omega * dt;
      const turnsBefore = Math.floor(s.turns * 2);
      s.turns += (Math.abs(s.omega) * dt) / (2 * Math.PI);
      if (Math.floor(s.turns * 2) !== turnsBefore) props.current.onTurns(s.turns);
      // גובה הטיפוס לפי המהירות הזוויתית, עם תאוצה ודעיכה
      const target = Math.min(130, Math.abs(s.omega) * 15);
      s.climb += (target - s.climb) * Math.min(1, dt * (target > s.climb ? 5 : 1.8));
      s.peak = Math.max(s.peak * Math.exp(-dt * 0.3), s.climb);
      // היין יורד: נולדות רגליים בגובה שאליו הגיע
      if (s.climb < prevClimb - 0.4 && s.peak > 40 && s.legs.length < 14 && Math.random() < dt * 9) {
        const yTop = s.level + s.climb * 0.3 - s.peak * 0.95 + Math.random() * 10;
        const side = Math.random() < 0.5 ? -1 : 1;
        const u = 0.25 + Math.random() * 0.7;
        s.legs.push({ x: CX + side * u * (bowlW(yTop) - 8), y: yTop, len: 14 + Math.random() * 18, v: 6 + Math.random() * 4, life: 1, w: 4 + Math.random() * 3 });
      }
      prevClimb = s.climb;
      for (const l of s.legs) {
        l.len += l.v * dt;
        l.life -= dt * 0.07;
      }
      s.legs = s.legs.filter((l) => l.life > 0 && l.y + l.len < s.level + 40);
      // ניחוחות
      if (Math.abs(s.omega) > 3.5 || s.climb > 40) {
        s.aromaT += dt;
        if (s.aromaT > 0.75) {
          s.aromaT = 0;
          spawnAroma();
        }
      }
      s.level += (s.levelTarget - s.level) * Math.min(1, dt * 2.5);
      for (let i = 0; i < 3; i++) s.color[i] += (s.colorT[i] - s.color[i]) * Math.min(1, dt * 3);
      draw(t);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  // גרירה: זווית סביב מרכז הקערה
  const angle = (e: React.PointerEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + (r.height * BELLY) / H), e.clientX - (r.left + r.width / 2));
  };
  const down = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    st.current.drag = { a: angle(e), t: performance.now() };
  };
  const move = (e: React.PointerEvent) => {
    const s = st.current;
    if (!s.drag) return;
    const a = angle(e), now = performance.now();
    let d = a - s.drag.a;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    const dt = Math.max(0.008, (now - s.drag.t) / 1000);
    s.omega += (Math.max(-16, Math.min(16, d / dt)) - s.omega) * 0.35;
    s.drag = { a, t: now };
  };
  const up = () => (st.current.drag = null);

  return (
    <div
      ref={wrap}
      role="img"
      aria-label={label}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="relative mx-auto aspect-[400/540] w-full max-w-[400px] cursor-grab touch-none select-none active:cursor-grabbing"
    >
      <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      {/* הזכוכית */}
      <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="glassEdge" x1="0" x2="1">
            <stop offset="0" stopColor="#faf7f2" stopOpacity="0.75" />
            <stop offset="0.5" stopColor="#faf7f2" stopOpacity="0.18" />
            <stop offset="1" stopColor="#faf7f2" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          d={`M ${CX - RIMW} ${RIM} C ${CX - RIMW - 25} ${RIM + 90}, ${CX - BELLYW - 6} ${BELLY - 40}, ${CX - BELLYW} ${BELLY} C ${CX - BELLYW + 4} ${BOTTOM - 40}, ${CX - 60} ${BOTTOM + 8}, ${CX - 9} ${BOTTOM + 14} L ${CX - 7} 478 C ${CX - 8} 500, ${CX - 90} 506, ${CX - 100} 516 L ${CX + 100} 516 C ${CX + 90} 506, ${CX + 8} 500, ${CX + 7} 478 L ${CX + 9} ${BOTTOM + 14} C ${CX + 60} ${BOTTOM + 8}, ${CX + BELLYW - 4} ${BOTTOM - 40}, ${CX + BELLYW} ${BELLY} C ${CX + BELLYW + 6} ${BELLY - 40}, ${CX + RIMW + 25} ${RIM + 90}, ${CX + RIMW} ${RIM}`}
          fill="rgba(250,247,242,0.035)"
          stroke="url(#glassEdge)"
          strokeWidth="2"
        />
        <ellipse cx={CX} cy={RIM} rx={RIMW} ry="11" fill="none" stroke="#faf7f2" strokeOpacity="0.55" strokeWidth="1.6" />
        <path d={`M ${CX - 112} ${RIM + 40} C ${CX - 134} ${RIM + 120}, ${CX - 134} ${BELLY + 30}, ${CX - 104} ${BELLY + 90}`} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
        <path d={`M ${CX + 120} ${RIM + 70} C ${CX + 132} ${RIM + 120}, ${CX + 134} ${BELLY - 20}, ${CX + 128} ${BELLY + 10}`} fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx={CX} cy="516" rx="100" ry="9" fill="none" stroke="#faf7f2" strokeOpacity="0.35" />
      </svg>
      <div ref={smoke} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2" />
    </div>
  );
});
