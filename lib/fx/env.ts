// תשתית משותפת לאפקטים: מה המכשיר יכול, לולאת ציור שרצה רק כשרואים אותה, וסמן מוחלק.

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isTouch = () => matchMedia("(hover: none)").matches;

/** "off" = בלי WebGL בכלל (מציגים את הגרסה הסטטית), "low" = רזולוציה נמוכה, "high" = הכול */
export function tier(): "off" | "low" | "high" {
  if (reducedMotion()) return "off";
  const probe = document.createElement("canvas").getContext("webgl2");
  if (!probe) return "off";
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  return isTouch() || (navigator.hardwareConcurrency ?? 8) <= 4 ? "low" : "high";
}

/** לולאה שרצה רק כשהאלמנט על המסך והטאב פעיל. dt בשניות, חסום ל-1/20 כדי שלא יקפוץ אחרי השהיה. */
export function loop(el: Element, draw: (dt: number, t: number) => void) {
  let raf = 0, last = 0, t = 0, seen = false;
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 20);
    last = now;
    t += dt;
    draw(dt, t);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    const on = seen && !document.hidden;
    if (on && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    } else if (!on && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "10%" });
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", sync);
    cancelAnimationFrame(raf);
  };
}

/** מיקום הסמן בתוך האלמנט (0..1, y כלפי מטה) ומהירות. קוראים ל-step בכל פריים. עובד גם במגע. */
export function pointer(el: HTMLElement, ease = 10) {
  const p = { x: 0.5, y: 0.5, vx: 0, vy: 0, inside: false, down: false };
  let tx = 0.5, ty = 0.5;
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
    if (!p.inside) { p.x = tx; p.y = ty; }
    p.inside = true;
  };
  const leave = () => { p.inside = p.down = false; };
  const down = (e: PointerEvent) => { move(e); p.down = true; };
  const up = () => { p.down = false; };
  el.addEventListener("pointermove", move, { passive: true });
  el.addEventListener("pointerdown", down, { passive: true });
  el.addEventListener("pointerleave", leave);
  window.addEventListener("pointerup", up);
  return Object.assign(p, {
    step(dt: number) {
      const k = 1 - Math.exp(-ease * dt), x = p.x, y = p.y;
      p.x += (tx - p.x) * k;
      p.y += (ty - p.y) * k;
      p.vx = dt ? (p.x - x) / dt : 0;
      p.vy = dt ? (p.y - y) / dt : 0;
    },
    destroy() {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerup", up);
    },
  });
}
