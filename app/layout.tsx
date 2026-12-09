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

const langBoot = `try{var q=new URLSearchParams(location.search).get("lang"),s=localStorage.getItem("winio-lang"),l=q==="en"||q==="he"?q:s;if(l==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr"}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning className={`${heebo.variable} ${serif.variable} ${display.variable}`}>
      <head>
        {/* קובע שפה וכיוון עוד לפני שהדף מצויר, כדי שלא יהיה "קפיצה" מעברית לאנגלית */}
        <script dangerouslySetInnerHTML={{ __html: langBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
