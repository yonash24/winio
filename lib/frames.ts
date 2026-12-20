import { film } from "@/scenes.config";

export function frameUrl(index: number): string {
  return film.framePath.replace("%04d", String(index + 1).padStart(4, "0"));
}

// מתחיל לטעון את כל הפריימים ומחזיר מיד את המערך (התמונות מתמלאות ברקע) ומדווח התקדמות (0 עד 1).
// הפריים האחרון נטען ראשון: ההצפה צריכה אותו.
export function startFrames(onProgress: (p: number) => void): HTMLImageElement[] {
  let done = 0;
  const imgs = Array.from({ length: film.frameCount }, () => new Image());
  const order = [film.frameCount - 1, ...Array.from({ length: film.frameCount - 1 }, (_, i) => i)];
  for (const i of order) {
    const img = imgs[i];
    const finish = () => {
      done += 1;
      onProgress(done / film.frameCount);
    };
    img.onload = finish;
    img.onerror = finish;
    img.src = frameUrl(i);
  }
  return imgs;
}
