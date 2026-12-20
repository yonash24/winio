// מנגנון הלידים. בדמו: שומר ב-localStorage ומחזיר הצלחה אחרי השהיה קצרה.
// לחיבור אמיתי (webhook, מייל, CRM) מחליפים רק את גוף הפונקציה submitLead.

export type Lead = {
  name: string;
  phone: string;
  pkg: string;
  date: string;
  guests: number;
  note?: string;
  crate?: string[];
  lang: "he" | "en";
};

const KEY = "winio-leads";

export async function submitLead(lead: Lead): Promise<{ ok: true; id: string } | { ok: false }> {
  await new Promise((r) => setTimeout(r, 900));
  try {
    const id = Math.random().toString(36).slice(2, 8).toUpperCase();
    const all = JSON.parse(localStorage.getItem(KEY) || "[]");
    all.push({ ...lead, id, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    return { ok: true, id };
  } catch {
    return { ok: false };
  }
}

// טלפון ישראלי: נייד 05X-XXXXXXX או קווי 0X-XXXXXXX, עם או בלי מקפים/רווחים/+972
export function isIsraeliPhone(v: string) {
  const d = v.replace(/[\s\-()]/g, "").replace(/^\+972/, "0").replace(/^972/, "0");
  return /^0(5\d|[2-4689]|7\d)\d{7}$/.test(d);
}
