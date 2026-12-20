// משטח WebGL אחד שממלא את ה-canvas, עם שיידר משלך. כאן: היין שמציף את הדף.
import * as THREE from "three";
import { tier } from "./env";

type Opts = {
  fragment: string; // מקבל: varying vec2 vUv (y כלפי מעלה), uniform vec2 uRes, uniform float uTime
  vertex?: string;
  uniforms?: Record<string, THREE.IUniform>;
  /** חלק מרזולוציית המסך שבה מציירים (0.6 = 60%). שיידר מלא מסך כבד, והיין רך ממילא */
  scale?: number;
  /** תקרת DPR */
  maxDpr?: number;
};

const FLAT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }";

/** מחזיר null כשאין WebGL או כשהמשתמש ביקש פחות תנועה: מציגים את הגרסה הסטטית. */
export function createSurface(canvas: HTMLCanvasElement, o: Opts) {
  const level = tier();
  if (level === "off") return null;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  const uniforms = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, ...o.uniforms } as Record<string, THREE.IUniform>;
  const geometry = new THREE.PlaneGeometry(1, 1);
  const material = new THREE.ShaderMaterial({ vertexShader: o.vertex ?? FLAT, fragmentShader: o.fragment, uniforms, transparent: true, depthTest: false });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const scene = new THREE.Scene().add(mesh);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    const dpr = Math.min(devicePixelRatio || 1, o.maxDpr ?? 1.5);
    renderer.setPixelRatio(dpr * (o.scale ?? 1));
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    level, uniforms, scene, camera, renderer,
    render(t: number) {
      uniforms.uTime.value = t;
      renderer.render(scene, camera);
    },
    destroy() {
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      for (const u of Object.values(uniforms)) if (u.value instanceof THREE.Texture) u.value.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
