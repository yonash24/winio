"use client";
import { useEffect, useRef } from "react";
import { wine, GLASS, BOWL } from "@/lib/wine";
import { getLenis } from "@/lib/scroll";
import { useContent } from "@/lib/i18n";

// ההצפה: canvas WebGL אחד, קבוע, מאחורי כל התוכן. הכוס בסוף הסרט מתמלאת, גולשת ומציפה את המסך,
// ומשם הדף כולו "יושב" ביין חי: גלים, נטייה לפי מהירות הגלילה, אדוות מתחת לסמן, ובסוף כוס אחת מלאה.

const G = GLASS;
// חצי רוחב הקערה כפונקציה ליניארית למקוטעין מתוך המדידות (שלילי מתחת לתחתית)
const BOWL_GLSL = (() => {
  const f = (n: number) => n.toFixed(4);
  let s = `float bowlW(float y){\n  if (y < ${f(BOWL[0][0])}) return ${f(BOWL[0][1])};\n`;
  for (let i = 1; i < BOWL.length; i++) {
    const [y0, w0] = BOWL[i - 1], [y1, w1] = BOWL[i];
    s += `  if (y < ${f(y1)}) return mix(${f(w0)}, ${f(w1)}, (y - ${f(y0)}) / ${f(y1 - y0)});\n`;
  }
  return s + `  return ${f(G.bottomY)} - y;\n}`;
})();
const FRAGMENT = (water: string) => /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes; uniform float uTime;
uniform sampler2D uFrame;
uniform vec4 uCover;
uniform float uPour, uLevel, uTilt, uSwell, uAspect, uGlass, uFill, uRoll, uGlow, uSweep;
uniform vec3 uTint, uLight, uGlassPos;
${water}

#define CX ${G.cx.toFixed(4)}
#define RIMY ${G.rimY.toFixed(4)}
#define RIMW ${G.rimW.toFixed(4)}
#define BOTTOMY ${G.bottomY.toFixed(4)}
#define WINEY ${G.wineY.toFixed(4)}
#define RIMH 0.028
#define STEMW ${G.stemW.toFixed(4)}
${BOWL_GLSL}

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 frameAt(vec2 f){ return texture2D(uFrame, vec2(f.x, 1. - f.y)).rgb; }
vec3 frameBlur(vec2 f, float b){
  vec2 uv = vec2(f.x, 1. - f.y), o = vec2(0.011, 0.019);
  vec3 c = texture2D(uFrame, uv, b).rgb * 0.36;
  c += texture2D(uFrame, uv + o, b).rgb * 0.16;
  c += texture2D(uFrame, uv - o, b).rgb * 0.16;
  c += texture2D(uFrame, uv + vec2(o.x, -o.y), b).rgb * 0.16;
  c += texture2D(uFrame, uv + vec2(-o.x, o.y), b).rgb * 0.16;
  return c;
}
float waves(float xa, float t){
  return 0.010 * sin(xa * 2.7 + t * 0.8) + 0.0055 * sin(xa * 6.1 - t * 1.3 + 1.7)
       + 0.0028 * sin(xa * 13.3 + t * 2.2) + 0.007 * (noise(vec2(xa * 1.8, t * 0.3)) - 0.5);
}
float surfaceAt(float x, float base){
  float xa = x * uAspect;
  float h = base + uTilt * (x - 0.5) + uSwell * waves(xa, uTime) + uRoll * sin(xa * 1.7 - uTime * 1.6);
  h += (texture2D(uWater, vec2(x, clamp(h, 0.01, 0.99))).r - 0.5) * 0.07;
  return h;
}
vec3 wineShade(float d, vec2 f, vec3 w3){
  vec3 ruby = uTint;
  vec3 garnet = uTint * vec3(0.21, 0.18, 0.25);
  vec3 col = mix(ruby * 0.36, garnet * 0.85, smoothstep(0.0, 0.22, d));
  col *= mix(1.0, 0.45, smoothstep(0.2, 1.0, d));
  // האור עובר דרך היין: הכרם מהסרט, מעוות ומוכתם
  vec2 rf = f + w3.xy * 0.09 + vec2(sin(f.y * 9. + uTime * 0.4), cos(f.x * 7. - uTime * 0.3)) * 0.012;
  vec3 bg = frameBlur(rf, 2.5);
  col += bg * uTint * vec3(0.7, 0.42, 0.45) * (1.0 - 0.6 * smoothstep(0., 0.8, d));
  col += uLight * ruby * 0.1 * exp(-d * 9.);
  // רגע ההצפה המלאה: אור שקיעה זהוב שחוצה את היין באלכסון, ועיגולי bokeh רכים שנסחפים בו
  if (uGlow > 0.001) {
    float band = exp(-pow((vUv.x * 0.8 + (1. - vUv.y) * 0.55 - uSweep) / 0.26, 2.));
    col += uLight * mix(ruby, vec3(1.), 0.35) * band * 0.75 * uGlow;
    vec2 kp = vec2(vUv.x * uAspect * 5., vUv.y * 5. + uTime * 0.08);
    vec2 kc = floor(kp), kf = fract(kp);
    float kh = hash(kc + 7.1);
    vec2 ko = vec2(hash(kc + 3.3), hash(kc + 9.7)) * 0.5 + 0.25 + 0.08 * vec2(sin(uTime * 0.5 + kh * 6.), cos(uTime * 0.4 + kh * 5.));
    float disc = smoothstep(0.17 + 0.1 * kh, 0.05, length(kf - ko)) * step(0.68, kh);
    col += uLight * vec3(1., 0.72, 0.42) * disc * 0.26 * uGlow * (0.3 + band);
  }
  // זוהר מתחת לפני השטח
  col += ruby * 0.22 * exp(-d * 60.);
  // בועות זעירות
  vec2 bp = vec2(vUv.x * uAspect * 22., vUv.y * 22. - uTime * 0.6);
  vec2 cell = floor(bp), fr = fract(bp);
  float hb = hash(cell);
  if (hb > 0.955 && d > 0.015) {
    vec2 c = vec2(0.5 + 0.25 * sin(uTime * 1.7 + hb * 40.), 0.5);
    float r = length(fr - c);
    float ring = smoothstep(0.06, 0.04, r) - 0.6 * smoothstep(0.035, 0.015, r);
    col += uLight * 0.28 * ring * (1. - smoothstep(0.05, 0.5, d));
  }
  // ברק זהוב שזז על פני השטח
  float gl = pow(noise(vec2(vUv.x * uAspect * 4.2 - uTime * 0.18, uTime * 0.12)), 4.);
  col += uLight * (gl * 1.7 * exp(-d * 75.) + w3.z * 0.7 * exp(-d * 20.));
  // מניסקוס: קו דק ובהיר בשפה
  float m = smoothstep(2.4 / uRes.y, 0.0, d);
  col = mix(col, ruby * 1.25 + uLight * 0.35, m * 0.95);
  return col;
}

void main(){
  vec2 s = vec2(vUv.x, 1. - vUv.y);
  vec2 f = s * uCover.xy + uCover.zw;
  float px = 1. / uRes.y;
  float P = uPour;
  vec3 w3 = water(vUv);

  // "אוויר": הכרם בשקיעה, מטושטש ומוחשך
  float air = P >= 0.999 ? 1. : smoothstep(0.36, 0.6, P);
  vec4 outc = vec4(0.);
  if (air > 0.) {
    vec3 a = frameBlur(f + w3.xy * 0.03, 3.2) * 0.34;
    a *= mix(vec3(1.), uLight * 1.3, 0.4);
    vec2 vc = s - 0.5;
    a *= 1. - 0.9 * dot(vc, vc);
    outc = vec4(a * air, air);
  }

  float rimUp = 1. - (RIMY - uCover.w) / uCover.y;
  float aa = uCover.y * px * 1.5; // פיקסל אחד וחצי ביחידות הפריים
  float dx = abs(f.x - CX);
  float holeK = 0.;

  if (P > 0. && P < 0.62) {
    // הכוס בפריים: פני היין עולים בתוך הקערה (מצוירים מהפריים עצמו, באותו מקום בדיוק)
    float a = smoothstep(0., 0.26, P);
    float q = smoothstep(0.22, 0.46, P);
    float gy = mix(WINEY, RIMY, a);
    float bw = bowlW(clamp(f.y, RIMY, 1.)) - 0.004; // פנים הדופן
    // מעל קו השפה: רק בתוך אליפסת השפה, כך שפני היין המלא יושבים בדיוק בפה של הכוס
    vec2 re = vec2(dx / (RIMW - 0.004), (f.y - RIMY) / RIMH);
    float lip = f.y >= RIMY ? 1. : smoothstep(1. + aa * 30., 1. - aa * 30., dot(re, re));
    float inside = smoothstep(bw + aa, bw - aa, dx) * lip;
    float top0 = gy - 0.06;
    if (inside > 0. && f.y > top0 - 0.012) {
      float slosh = 0.004 * sin(f.x * 38. + uTime * 3.) * a * (1. - a) * 4.;
      float sy = f.y < gy + 0.06 ? f.y - gy + WINEY + slosh
        : mix(WINEY + 0.06, BOTTOMY - 0.012, (f.y - gy - 0.06) / max(BOTTOMY - 0.012 - gy - 0.06, 0.001));
      float sx = CX + (f.x - CX) * (bowlW(sy) - 0.004) / max(bw, 0.001);
      vec3 c = frameAt(vec2(sx, sy) + w3.xy * 0.012);
      c += uLight * w3.z * 0.3;
      float m = inside * smoothstep(top0 - 0.012, top0 + 0.004, f.y) * smoothstep(0., 0.025, P);
      outc = mix(outc, vec4(c, 1.), m);
    }
    // הגלישה: היין עובר את השפה מסביב, ושתי טיפות עבות זולגות על הדופן החיצונית,
    // משאירות שובל דק, מתכנסות אל הרגל וממשיכות עד תחתית המסך
    if (q > 0.) {
      float ring = abs(sqrt(dot(re, re)) - 1.) * RIMH;
      float rm = smoothstep(0.006 * q + aa, 0.006 * q - aa, ring) * step(0.001, q);
      vec3 wc = frameAt(vec2(CX - 0.06, 0.6));
      outc = mix(outc, vec4(wc * 1.15 + uLight * 0.12, 1.), rm);
      for (int i = 0; i < 2; i++) {
        float side = i == 0 ? -1. : 1.;
        float sp = i == 0 ? 1.0 : 0.88;
        float yy = f.y;
        float end = RIMY + q * sp * (1.14 - RIMY);
        if (yy < RIMY - 0.008 || yy > end + 0.04) continue;
        float wall = max(bowlW(max(yy, RIMY)), STEMW);
        float trail = (0.012 + 0.003 * sin(yy * 25. + side - uTime * 2.)) * smoothstep(end + 0.01, end - 0.03, yy);
        trail *= 0.55 + 0.45 * smoothstep(RIMY - 0.008, RIMY + 0.03, yy);
        // ראש הטיפה: דמעה מוארכת, עגולה בקצה התחתון
        float hd = yy - end + 0.03;
        float bulb = 0.019 * exp(-pow(hd / (hd > 0. ? 0.02 : 0.075), 2.)) * smoothstep(RIMY, RIMY + 0.03, end);
        float th = (trail + bulb) * mix(1., 0.6, smoothstep(0.7, 0.84, yy));
        float ox = side * (f.x - CX) - wall;
        float tm = smoothstep(-0.005, -0.002, ox) * smoothstep(th + aa, th - aa, ox);
        if (tm > 0.) {
          float u = clamp(ox / max(th, 0.001), 0., 1.);
          vec3 tc = mix(frameAt(f) * uTint * 1.5, frameAt(vec2(CX + side * 0.07, 0.6)) * 1.2, 0.86);
          tc = tc * 0.85 + uTint * 0.2;
          tc *= mix(1.15, 0.55, u * u); // טיפה עגולה: כהה בשוליים
          tc += (uLight * 0.22 + vec3(0.25, 0.04, 0.06)) * exp(-pow((u - 0.3) / 0.14, 2.));
          outc = mix(outc, vec4(tc, 1.), tm);
        }
      }
    }
    // פנים הכוס נשאר גלוי עד שהמבול עובר את השפה, ואז הכוס "נבלעת" ביין
    float ow = bowlW(max(f.y, RIMY)) - 0.002;
    holeK = smoothstep(ow + aa, ow - aa, dx) * step(RIMY - 0.02, f.y) * (1. - smoothstep(rimUp - 0.01, rimUp + 0.09, uLevel));
  }

  // פני היין של הדף כולו (בהצפה המפלס מגיע מ-JS: עולה מתחתית המסך, מציף ויורד)
  float sd = vUv.y - surfaceAt(vUv.x, uLevel);

  // בהזמנה: היין מתכנס לכוס אחת
  vec2 gp = vec2(0.);
  float bowl = 1.;
  float R = max(uGlassPos.z, 0.01);
  if (uGlass > 0.001) {
    vec2 c = vec2(uGlassPos.x * uAspect, 1. - uGlassPos.y);
    gp = (vec2(vUv.x * uAspect, vUv.y) - c) / R;
    bowl = max((length(gp / vec2(0.8, 1.0)) - 1.) * 0.8, gp.y - 0.62);
    float inner = bowl + 0.04;
    float fy = mix(-0.96, 0.22, uFill) + (waves(gp.x * R * 1.2, uTime) * 0.6 + uTilt * 0.25 * gp.x * R) / R
             + (texture2D(uWater, vUv).r - 0.5) * 0.5;
    float sdG = max(inner, gp.y - fy) * R;
    sd = mix(sd, sdG, uGlass);
  }

  if (sd < px * 1.5) {
    float d = max(-sd, 0.);
    vec3 col = wineShade(d, f, w3);
    float a = smoothstep(px, -px, sd) * (1. - holeK);
    outc = mix(outc, vec4(col, 1.), a);
  }

  // קווי הזכוכית של הכוס האחרונה
  if (uGlass > 0.001) {
    float pp = px / R;
    float wallL = smoothstep(pp * 1.6, 0., abs(bowl)) * step(gp.y, 0.63);
    vec2 rp = (gp - vec2(0., 0.62)) / vec2(0.63, 0.07);
    float rim = smoothstep(pp * 1.6, 0., abs(length(rp) - 1.) * 0.07);
    vec2 sq = abs(gp - vec2(0., -1.32)) - vec2(0.03, 0.34);
    float stem = length(max(sq, 0.)) + min(max(sq.x, sq.y), 0.);
    vec2 fp = (gp - vec2(0., -1.66)) / vec2(0.55, 0.075);
    float foot = (length(fp) - 1.) * 0.075;
    float body = (1. - smoothstep(0., pp, stem)) * 0.22 + (1. - smoothstep(0., pp, foot)) * 0.14;
    float lines = max(max(wallL, rim), max(smoothstep(pp * 1.5, 0., abs(stem)), smoothstep(pp * 1.5, 0., abs(foot))));
    float shine = smoothstep(0.1, 0., abs(gp.x + 0.52 - gp.y * 0.12)) * smoothstep(0.5, 0.2, abs(gp.y - 0.05)) * step(bowl, 0.);
    float ga = clamp(lines * 0.6 + body + shine * 0.22, 0., 1.) * smoothstep(0.35, 0.9, uGlass);
    vec3 gc = mix(vec3(0.98, 0.96, 0.93), uLight, 0.25);
    outc = vec4(outc.rgb * (1. - ga) + gc * ga, max(outc.a, ga));
  }

  gl_FragColor = outc;
}`;

const FLOOD = 1.08; // המפלס ברגע ההצפה המלאה (מעל ראש המסך)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export default function WineFlood({ frame }: { frame: HTMLImageElement }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const { pour: pourText } = useContent();

  useEffect(() => {
    const cv = canvas.current!;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, { createSurface }, { createRipples, WATER_GLSL }, { tier, isTouch }] = await Promise.all([
        import("three"),
        import("@/lib/fx/surface"),
        import("@/lib/fx/ripples"),
        import("@/lib/fx/env"),
      ]);
      if (!frame.naturalWidth) await frame.decode().catch(() => {});
      if (disposed) return;
      const lvl = tier();
      const mobile = window.innerWidth < 768;
      const tex = new THREE.Texture(frame);
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;

      const gridW = mobile ? 96 : 192;
      const gridH = Math.round(gridW * (window.innerHeight / window.innerWidth));
      const rip = createRipples(gridW, gridH, 0.982);
      const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
      const s = createSurface(cv, {
        scale: mobile ? 0.5 : 0.6,
        maxDpr: lvl === "low" ? 1.25 : 1.5,
        fragment: FRAGMENT(WATER_GLSL),
        uniforms: {
          uFrame: { value: tex },
          uCover: { value: new THREE.Vector4(1, 1, 0, 0) },
          uPour: { value: 0 },
          uLevel: { value: 0 },
          uTilt: { value: 0 },
          uSwell: { value: 1 },
          uRoll: { value: 0 },
          uGlow: { value: 0 },
          uSweep: { value: 0 },
          uAspect: { value: 1 },
          uGlass: { value: 0 },
          uFill: { value: 1 },
          uTint: { value: V(...wine.tint) },
          uLight: { value: V(...wine.light) },
          uGlassPos: { value: V(0.75, 0.3, 0.25) },
          uWater: { value: rip.texture },
          uTexel: { value: rip.texel },
        },
      });
      if (!s) {
        tex.dispose();
        return;
      }
      wine.live = true;
      document.documentElement.classList.add("fx-live");
      const u = s.uniforms;

      // מעקב אחרי הסמן / האצבע על כל המסך
      const ptr = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, moved: false, down: false, seen: false };
      const onMove = (e: PointerEvent) => {
        ptr.x = e.clientX / window.innerWidth;
        ptr.y = e.clientY / window.innerHeight;
        if (!ptr.seen) {
          ptr.px = ptr.x;
          ptr.py = ptr.y;
          ptr.seen = true;
        }
        ptr.moved = true;
      };
      const onDown = (e: PointerEvent) => {
        ptr.down = true;
        onMove(e);
      };
      const onUp = () => (ptr.down = false);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });

      // פרמטרים של cover: אותה מתמטיקה כמו ב-CinemaScroll.draw
      let vw = 0, vh = 0, rimUp = 0.8;
      const cover = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        const k = Math.max(vw / frame.naturalWidth, vh / frame.naturalHeight);
        const w = frame.naturalWidth * k, h = frame.naturalHeight * k;
        const ox = (vw - w) / 2, oy = (vh - h) / 2;
        (u.uCover.value as InstanceType<typeof THREE.Vector4>).set(vw / w, vh / h, -ox / w, -oy / h);
        u.uAspect.value = vw / vh;
        rimUp = 1 - (G.rimY - -oy / h) / (vh / h);
      };
      cover();
      window.addEventListener("resize", cover);

      // הסקשנים: לכל אחד data-wine עם המפלס שלו
      let sections: HTMLElement[] = [];
      let pourEl: HTMLElement | null = null, bookEl: HTMLElement | null = null, footEl: HTMLElement | null = null, anchor: HTMLElement | null = null;
      const collect = () => {
        sections = Array.from(document.querySelectorAll<HTMLElement>("[data-wine]"));
        pourEl = document.getElementById("pour");
        bookEl = document.getElementById("booking");
        footEl = document.querySelector("footer");
        anchor = document.querySelector("[data-glass-anchor]");
      };
      collect();
      const collectT = setInterval(collect, 1500);
      // מפלס של סקשן: מספר קבוע, או "edge" = פני היין נצמדים לסמן שבתוך הסקשן (בין הטקסט לחוגה).
      // data-wine-cap: היין לא עולה מעל התחתית של הכותרת הזו
      const levelOf = (el: HTMLElement) => {
        let v: number;
        if (el.dataset.wine === "edge") {
          const m = el.querySelector<HTMLElement>("[data-wine-edge]");
          const lo = parseFloat(el.dataset.wineMin || "0.08"), hi = parseFloat(el.dataset.wineMax || "0.9");
          v = m ? clamp(1 - m.getBoundingClientRect().top / vh, lo, hi) : lo;
        } else v = parseFloat(el.dataset.wine || "0");
        if (isNaN(v)) v = 0;
        const cap = el.querySelector<HTMLElement>("[data-wine-cap]");
        if (cap) {
          const b = cap.getBoundingClientRect().bottom;
          if (b > 0 && b < vh) v = Math.min(v, 1 - (b + vh * 0.06) / vh);
        }
        // המפלס אף פעם לא חוצה כותרת: אם פני השטח נופלים על כותרת שעל המסך, יורדים אל מתחתיה (או עולים מעליה)
        el.querySelectorAll<HTMLElement>("h2, [data-wine-avoid]").forEach((h) => {
          const r = h.getBoundingClientRect();
          const sY = (1 - v) * vh;
          if (r.height && r.top - 12 < sY && r.bottom + 12 > sY) {
            v = r.bottom + vh * 0.04 < vh ? 1 - (r.bottom + vh * 0.04) / vh : 1 - (r.top - vh * 0.03) / vh;
          }
        });
        return clamp(v, 0, 1.05);
      };

      let ang = 0, angV = 0, swell = 1, swellV = 0, t = 0, last = performance.now(), raf = 0;
      let sleeping = false, calm = 0, hintState = 0, hintT = 0, idle = 0, lastScroll = window.scrollY;
      const touch = isTouch();

      const frameLoop = (now: number) => {
        raf = requestAnimationFrame(frameLoop);
        const dt = Math.min((now - last) / 1000, 1 / 20);
        last = now;
        t += dt;

        // התקדמות #pour: מהרגע שהסרט נגמר (ראש הסקשן בתחתית המסך) עד שתחתיתו מגיעה לתחתית המסך
        let P = 0;
        if (pourEl) {
          const r = pourEl.getBoundingClientRect();
          P = clamp((vh - r.top) / r.height, 0, 1);
        }
        wine.pour = P;
        cv.style.opacity = P > 0 ? "1" : "0";
        if (P <= 0) return;

        // מפלס היעד לפי הסקשן שבאמצע המסך
        // אין סקשן באמצע (למשל בתוך #pour): נשארים עם הקודם, ובהצפה יורדים אל המפלס של הסקשן הראשון
        let target = P < 1 && sections[0] ? levelOf(sections[0]) : wine.targetLevel;
        for (const el of sections) {
          const r = el.getBoundingClientRect();
          if (r.top <= vh * 0.55 && r.bottom > vh * 0.55) target = levelOf(el);
        }
        wine.targetLevel = target;

        // הכוס האחרונה
        let g = 0;
        if (bookEl) {
          const r = bookEl.getBoundingClientRect();
          g = smooth(vh * 0.95, vh * 0.2, r.top);
          if (r.bottom < vh * 0.25) g *= smooth(vh * -0.1, vh * 0.25, r.bottom);
        }
        let fill = 1;
        if (footEl) {
          const r = footEl.getBoundingClientRect();
          fill = 1 - 0.9 * smooth(vh, vh - r.height, r.top);
        }
        wine.glassMode = g;
        wine.glassFill = fill;
        if (anchor && g > 0) {
          const r = anchor.getBoundingClientRect();
          const R = r.height / 2.33 / vh;
          (u.uGlassPos.value as InstanceType<typeof THREE.Vector3>).set((r.left + r.width / 2) / vw, r.top / vh + 0.62 * R, R);
        }

        // מפלס: בזמן ההצפה לפי הגלילה, אחר כך מתקרב ליעד ברכות
        // עולה מתחתית המסך (0.3-0.56), רגע קצר של הצפה מלאה עם אור, ויורד אל המפלס של הסיפור (0.64-0.9)
        if (P < 1) {
          if (P < 0.56) wine.level = -0.12 + (FLOOD + 0.12) * smooth(0.3, 0.56, P);
          else if (P < 0.64) wine.level = FLOOD;
          else wine.level = FLOOD + (target - FLOOD) * smooth(0.64, 0.9, P);
        } else {
          wine.level += (target - wine.level) * (1 - Math.exp(-dt * 2.6));
        }

        // צבעים
        const kc = 1 - Math.exp(-dt * 3.5);
        for (let i = 0; i < 3; i++) {
          wine.tint[i] += (wine.tintTarget[i] - wine.tint[i]) * kc;
          wine.light[i] += (wine.lightTarget[i] - wine.light[i]) * kc;
        }

        // נטייה והתנפחות לפי מהירות הגלילה, עם קפיץ משוכך
        const lenis = getLenis();
        const v = lenis ? lenis.velocity : 0;
        const sens = mobile ? 0.5 : 0.25;
        const angT = clamp(v * sens, -6, 6) * (Math.PI / 180);
        angV += (40 * (angT - ang) - 9 * angV) * dt;
        ang += angV * dt;
        const swT = 1 + Math.min(Math.abs(v) / (mobile ? 18 : 28), 2);
        swellV += (40 * (swT - swell) - 9 * swellV) * dt;
        swell += swellV * dt;

        // אדוות מתחת לסמן / לאצבע, ליד פני השטח או בתוך היין
        const surfY = 1 - wine.level; // y כלפי מטה
        if (ptr.moved && P >= 0.56) {
          const dist = Math.hypot(ptr.x - ptr.px, ptr.y - ptr.py);
          const inWine = ptr.y > surfY - 0.06 && g < 0.5;
          if (inWine && dist > 0.002 && (!touch || ptr.down)) {
            const steps = Math.min(6, Math.ceil(dist / 0.012));
            for (let i = 1; i <= steps; i++) {
              const k = i / steps;
              const yy = ptr.py + (ptr.y - ptr.py) * k;
              const near = Math.abs(yy - surfY) < 0.05;
              rip.drop(ptr.px + (ptr.x - ptr.px) * k, Math.max(yy, surfY - 0.01), near ? 4 : 3, near ? 0.45 : 0.22);
            }
            if (hintState === 1) hintState = 2;
          }
          ptr.px = ptr.x;
          ptr.py = ptr.y;
          ptr.moved = false;
        }
        // בנייד: כל עצירה של גלילה מפילה טיפה אחת במרכז
        const sy = window.scrollY;
        if (sy !== lastScroll) idle = 0;
        else if (idle >= 0) {
          idle += dt;
          if (mobile && idle > 0.25 && P >= 1 && wine.level > 0.05) {
            rip.drop(0.5, surfY, 5, 0.5);
            idle = -1;
          }
        }
        lastScroll = sy;
        rip.step(dt);

        // הרמז "הזיזו את העכבר על היין", פעם אחת, כשהמפלס מתייצב
        if (hint.current) {
          const first = sections[0]?.getBoundingClientRect();
          const inFirst = !!first && first.top < vh * 0.5 && first.bottom > vh * 0.6;
          if (hintState === 0 && P >= 1 && inFirst && Math.abs(wine.level - target) < 0.01 && target > 0.2) {
            calm += dt;
            if (calm > 0.6) {
              hintState = 1;
              hintT = 0;
            }
          }
          if (hintState === 1) {
            hintT += dt;
            if (hintT > 4) hintState = 2;
          }
          const on = hintState === 1 && P >= 1;
          hint.current.style.opacity = on ? "1" : "0";
          hint.current.style.transform = `translateY(${(surfY * vh + 20).toFixed(1)}px)`;
        }

        // לולאה עוצרת כשאין יין ואין תנועה (המרתף)
        const still = wine.level < 0.003 && g < 0.002 && P >= 1 && !rip.active;
        if (still && sleeping) return;
        sleeping = still;

        u.uPour.value = P;
        u.uLevel.value = wine.level;
        u.uTilt.value = Math.tan(ang) * (vw / vh);
        u.uSwell.value = swell * (g > 0 ? 1 - 0.5 * g : 1);
        u.uRoll.value = 0.03 * smooth(0.3, 0.45, P) * (1 - smooth(0.62, 0.9, P));
        u.uGlow.value = P < 1 ? smooth(0.46, 0.58, P) * (1 - smooth(0.66, 0.8, P)) : 0;
        u.uSweep.value = -0.5 + 2.2 * smooth(0.46, 0.8, P);
        u.uGlass.value = g;
        u.uFill.value = fill;
        (u.uTint.value as InstanceType<typeof THREE.Vector3>).set(...wine.tint);
        (u.uLight.value as InstanceType<typeof THREE.Vector3>).set(...wine.light);
        s.render(t);

        // ה-marquee צף על פני השטח
        document.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
          const box = el.parentElement!.getBoundingClientRect();
          const y = surfY * vh - box.top - el.offsetHeight * 0.5;
          el.style.transform = `translateY(${y.toFixed(1)}px) rotate(${(-ang * 57.3 * 0.6).toFixed(2)}deg)`;
        });
      };
      raf = requestAnimationFrame(frameLoop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        clearInterval(collectT);
        window.removeEventListener("resize", cover);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        s.destroy();
        rip.texture.dispose();
        wine.live = false;
        document.documentElement.classList.remove("fx-live");
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [frame]);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-0" />
      <p
        ref={hint}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[15] text-center font-display text-lg italic tracking-[0.12em] text-candle opacity-0 transition-opacity duration-700 [text-shadow:0_2px_18px_rgba(0,0,0,0.8)]"
      >
        <span className="hidden [@media(hover:hover)]:inline">{pourText.hint}</span>
        <span className="[@media(hover:hover)]:hidden">{pourText.hintTouch}</span>
      </p>
    </>
  );
}
