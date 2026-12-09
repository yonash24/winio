// הקובץ היחיד ששולט בסרט, בתזמונים ובטקסטים.
// כל הטווחים הם "מסכי גלילה": 0 = תחילת הסרט, totalScreens = סופו.
// הסרט הנוכחי: 240 פריימים על 6 מסכים, כלומר כ-40 פריימים למסך.
//   0–0.8  הכרם מלמעלה  |  0.8–1.7 ידי החקלאי  |  1.7–3 זום לענבים
//   3–3.7  הענב נופל     |  3.7–4.6 הופך ליין   |  4.8–6 מזיגה וכוס מלאה

export const film = {
  frameCount: 240,
  framePath: "/frames/f_%04d.webp",
  totalScreens: 6,
};

export type Range = { from: number; to: number };
// טקסט בשתי השפות
export type T = { he: string; en: string };

export const hint: Range & { text: T } = { from: 0, to: 0.35, text: { he: "גללו למטה", en: "Scroll down" } };

export const captions: (Range & { text: T; sub?: T; eyebrow?: T })[] = [
  { from: 0, to: 0.7, text: { he: "WINIO", en: "WINIO" }, sub: { he: "כרם משפחתי מאז 1962", en: "A family vineyard since 1962" } },
  { from: 0.9, to: 1.7, eyebrow: { he: "הקטיף", en: "The Harvest" }, text: { he: "קטיף ידני בשעות הבוקר", en: "Picked by hand at dawn" } },
  { from: 1.9, to: 2.9, eyebrow: { he: "הענב", en: "The Grape" }, text: { he: "כל ענב נבחר לבד", en: "Every grape chosen by hand" } },
  { from: 3.1, to: 3.7, eyebrow: { he: "הרגע", en: "The Moment" }, text: { he: "ואז, הכול נעצר", en: "And then, everything stops" } },
  { from: 3.8, to: 4.6, eyebrow: { he: "ההתמרה", en: "The Transformation" }, text: { he: "מענב… ליין", en: "From grape… to wine" } },
  { from: 4.7, to: 5.6, eyebrow: { he: "הכוס", en: "The Glass" }, text: { he: "שנים של סבלנות. כוס אחת", en: "Years of patience. One glass" } },
  { from: 5.7, to: 6, eyebrow: { he: "ההזמנה", en: "The Invitation" }, text: { he: "בואו לטעום", en: "Come and taste" } },
];

export const cards: (Range & { label: T; value: T })[] = [
  { from: 1.0, to: 1.7, label: { he: "גובה הכרם", en: "Vineyard altitude" }, value: { he: "650 מטר", en: "650 meters" } },
  { from: 2.0, to: 2.9, label: { he: "סוג הענב", en: "Grape variety" }, value: { he: "קברנה סוביניון", en: "Cabernet Sauvignon" } },
  { from: 3.9, to: 4.6, label: { he: "שנת הבציר", en: "Vintage" }, value: { he: "2021", en: "2021" } },
];

export const buttons: (Range & { label: T; target: string; primary?: boolean })[] = [
  { from: 2.0, to: 2.9, label: { he: "הסיפור שלנו", en: "Our story" }, target: "#story" },
  { from: 4.8, to: 5.6, label: { he: "גלו את היינות", en: "Discover our wines" }, target: "#wines" },
  { from: 5.7, to: 6, label: { he: "הזמינו טעימה", en: "Book a tasting" }, target: "#booking", primary: true },
];
