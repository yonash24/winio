// סימולציית מים על רשת קטנה (CPU, כ-0.3ms לפריים). הפלט: טקסטורה, R = גובה סביב 0.5.
import * as THREE from "three";

export function createRipples(w = 192, h = 108, damping = 0.985) {
  let a = new Float32Array(w * h), b = new Float32Array(w * h);
  const px = new Uint8Array(w * h * 4).fill(255);
  const texture = new THREE.DataTexture(px, w, h);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  let acc = 0, energy = 0;
  return {
    texture,
    texel: new THREE.Vector2(1 / w, 1 / h),
    /** האם יש עדיין תנועה במים */
    get active() { return energy > 0.002; },
    /** x,y ב-0..1 (y כלפי מטה, כמו הסמן) */
    drop(x: number, y: number, radius = 3, strength = 0.6) {
      const cx = x * w, cy = (1 - y) * h;
      for (let j = Math.max(1, Math.floor(cy - radius)); j < Math.min(h - 1, cy + radius); j++)
        for (let i = Math.max(1, Math.floor(cx - radius)); i < Math.min(w - 1, cx + radius); i++) {
          const d = Math.hypot(i - cx, j - cy) / radius;
          if (d < 1) a[j * w + i] -= strength * (0.5 + 0.5 * Math.cos(d * Math.PI));
        }
      energy = 1;
    },
    step(dt: number) {
      if (energy <= 0.002) return;
      for (acc = Math.min(acc + dt, 0.05); acc >= 1 / 60; acc -= 1 / 60) {
        for (let j = 1; j < h - 1; j++)
          for (let i = 1, k = j * w + 1; i < w - 1; i++, k++)
            b[k] = ((a[k - 1] + a[k + 1] + a[k - w] + a[k + w]) / 2 - b[k]) * damping;
        [a, b] = [b, a];
      }
      let e = 0;
      for (let k = 0; k < a.length; k++) {
        const v = a[k];
        px[k * 4] = Math.max(0, Math.min(255, 128 + v * 127));
        e = Math.max(e, Math.abs(v));
      }
      energy = e;
      texture.needsUpdate = true;
    },
  };
}

/** להדביק בתוך השיידר: מחזיר היסט שבירה ומבריק. uWater = texture, uTexel = texel */
export const WATER_GLSL = /* glsl */ `
uniform sampler2D uWater; uniform vec2 uTexel;
vec3 water(vec2 uv) {
  float l = texture2D(uWater, uv - vec2(uTexel.x, 0.)).r, r = texture2D(uWater, uv + vec2(uTexel.x, 0.)).r;
  float d = texture2D(uWater, uv - vec2(0., uTexel.y)).r, u = texture2D(uWater, uv + vec2(0., uTexel.y)).r;
  vec2 n = vec2(l - r, d - u);
  return vec3(n, pow(max(dot(normalize(vec3(n * 6., 1.)), normalize(vec3(-.4, .6, .7))), 0.), 24.));
}`;
