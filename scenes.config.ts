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

export const hint: Range & { text: string } = { from: 0, to: 0.35, text: "גללו למטה" };

export const captions: (Range & { text: string; sub?: string; eyebrow?: string })[] = [
  { from: 0, to: 0.7, text: "WINIO", sub: "כרם משפחתי מאז 1962" },
  { from: 0.9, to: 1.7, eyebrow: "הקטיף", text: "קטיף ידני בשעות הבוקר" },
  { from: 1.9, to: 2.9, eyebrow: "הענב", text: "כל ענב נבחר לבד" },
  { from: 3.1, to: 3.7, eyebrow: "הרגע", text: "ואז, הכול נעצר" },
  { from: 3.8, to: 4.6, eyebrow: "ההתמרה", text: "מענב… ליין" },
  { from: 4.7, to: 5.6, eyebrow: "הכוס", text: "שנים של סבלנות. כוס אחת" },
  { from: 5.7, to: 6, eyebrow: "ההזמנה", text: "בואו לטעום" },
];

export const cards: (Range & { label: string; value: string })[] = [
  { from: 1.0, to: 1.7, label: "גובה הכרם", value: "650 מטר" },
  { from: 2.0, to: 2.9, label: "סוג הענב", value: "קברנה סוביניון" },
  { from: 3.9, to: 4.6, label: "שנת הבציר", value: "2021" },
];

export const buttons: (Range & { label: string; target: string; primary?: boolean })[] = [
  { from: 2.0, to: 2.9, label: "הסיפור שלנו", target: "#story" },
  { from: 4.8, to: 5.6, label: "גלו את היינות", target: "#wines" },
  { from: 5.7, to: 6, label: "הזמינו טעימה", target: "#booking", primary: true },
];
