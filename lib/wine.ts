// מצב משותף של היין שמציף את הדף. בלי React state: הקומפוננטות כותבות לכאן, וההצפה קוראת בכל פריים.

// מדידות על f_0240.webp (קואורדינטות הפריים 0..1, y כלפי מטה)
export const GLASS = {
  cx: 0.5, // מרכז הכוס
  rimY: 0.11, // שפת הכוס
  rimW: 0.133, // חצי רוחב השפה
  bellyY: 0.46, // הנקודה הרחבה של הקערה
  bellyW: 0.157,
  bottomY: 0.79, // תחתית הקערה
  wineY: 0.475, // קו היין בפריים
};

// צבעי היין לפי שנה בחוגה: מאדום־סגול צעיר ועד לבנה־ענבר של 1962
export const TINTS: Record<string, [number, number, number]> = {
  today: [0.76, 0.1, 0.26],
  "2008": [0.74, 0.12, 0.2],
  "1994": [0.7, 0.17, 0.15],
  "1979": [0.68, 0.27, 0.11],
  "1962": [0.64, 0.38, 0.1],
};

// צבע האור לפי שעת הסיור
export const LIGHTS: Record<string, [number, number, number]> = {
  classic: [1.0, 0.9, 0.72], // בוקר בהיר
  vineyard: [1.0, 0.8, 0.5], // צהריים
  evening: [1.0, 0.52, 0.22], // שקיעה
  base: [0.95, 0.7, 0.36], // candle
};

type V3 = [number, number, number];

export const wine = {
  level: 0, // מפלס נוכחי (0 = אין יין, 1 = ראש המסך)
  targetLevel: 0,
  tint: [...TINTS.today] as V3,
  tintTarget: [...TINTS.today] as V3,
  light: [...LIGHTS.base] as V3,
  lightTarget: [...LIGHTS.base] as V3,
  glassMode: 0, // 0 = מלבן המסך, 1 = כוס אחת
  glassFill: 1, // כמה מלאה הכוס האחרונה
  pour: 0, // 0..1 של #pour
  live: false, // ההצפה ב-WebGL פעילה (אחרת: הגרסה הסטטית ב-CSS)
};

export function setTint(key: string) {
  const t = TINTS[key];
  if (t) wine.tintTarget = [...t];
}
export function setLight(key: string) {
  const l = LIGHTS[key];
  if (l) wine.lightTarget = [...l];
}

export const rgb = (c: V3, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
