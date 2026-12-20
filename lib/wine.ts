// מצב משותף של היין שמציף את הדף. בלי React state: הקומפוננטות כותבות לכאן, וההצפה קוראת בכל פריים.

// מדידות על f_0240.webp (קואורדינטות הפריים 0..1, y כלפי מטה)
export const GLASS = {
  cx: 0.5, // מרכז הכוס
  rimY: 0.104, // מרכז אליפסת השפה
  rimW: 0.132, // חצי רוחב השפה
  bottomY: 0.8, // תחתית הקערה
  wineY: 0.47, // קו היין בפריים
  stemW: 0.011, // חצי רוחב הרגל
};

// חצי רוחב הדופן החיצונית של הקערה לפי y, נמדד על f_0240 (1280x720) בכמה גבהים
export const BOWL: [number, number][] = [
  [0.104, 0.132], [0.15, 0.137], [0.208, 0.142], [0.27, 0.147], [0.319, 0.151], [0.39, 0.154],
  [0.458, 0.155], [0.542, 0.151], [0.597, 0.145], [0.653, 0.131], [0.708, 0.107], [0.75, 0.08],
  [0.778, 0.052], [0.793, 0.03], [0.8, 0],
];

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
