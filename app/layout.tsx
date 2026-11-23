import type { Metadata } from "next";
import { Heebo, Frank_Ruhl_Libre, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const heebo = Heebo({ subsets: ["hebrew", "latin"], variable: "--font-heebo" });
// גופן סריף עברי אלגנטי לכותרות
const serif = Frank_Ruhl_Libre({ subsets: ["hebrew", "latin"], variable: "--font-serif" });
// גופן לשם המותג באותיות לטיניות
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "WINIO – כרם משפחתי מאז 1962",
  description: "הזמינו סיור וטעימה בכרם WINIO",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${serif.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
