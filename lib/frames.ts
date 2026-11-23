import { film } from "@/scenes.config";

export function frameUrl(index: number): string {
  return film.framePath.replace("%04d", String(index + 1).padStart(4, "0"));
}

// טוען את כל הפריימים מראש ומדווח התקדמות (0 עד 1).
export function preloadFrames(onProgress: (p: number) => void): Promise<HTMLImageElement[]> {
  let done = 0;
  const load = (i: number) =>
    new Promise<HTMLImageElement>((resolve) => {
      const img = new Image();
      const finish = () => {
        done += 1;
        onProgress(done / film.frameCount);
        resolve(img);
      };
      img.onload = finish;
      img.onerror = finish;
      img.src = frameUrl(i);
    });
  return Promise.all(Array.from({ length: film.frameCount }, (_, i) => load(i)));
}
