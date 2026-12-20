import type { Metadata, Viewport } from "next";
import { Heebo, Frank_Ruhl_Libre, Cormorant_Garamond } from "next/font/google";
import { business } from "@/content";
import "./globals.css";

const heebo = Heebo({ subsets: ["hebrew", "latin"], variable: "--font-heebo" });
// גופן סריף עברי אלגנטי לכותרות
const serif = Frank_Ruhl_Libre({ subsets: ["hebrew", "latin"], weight: ["300", "400", "500"], variable: "--font-serif" });
// WINIO, ספרות, אנגלית תצוגה, ונטוי לציטוטים
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });

const title = "WINIO – כרם משפחתי מאז 1962";
const description = "יקב משפחתי בגליל העליון, שלושה דורות. סיורים בכרם, טעימות, ערבי שקיעה וארגזי מתנה.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title,
  description,
  alternates: { canonical: "/", languages: { he: "/", en: "/?lang=en" } },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "he_IL",
    alternateLocale: ["en_US"],
    images: [{ url: "/og/og.jpg", width: 1200, height: 630, alt: "WINIO" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#2a0610", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Winery",
  name: "WINIO",
  description: "Family winery since 1962 (demo, fictional details)",
  telephone: business.phoneIntl,
  address: { "@type": "PostalAddress", streetAddress: "1 Vineyard Road", addressRegion: "Upper Galilee", addressCountry: "IL" },
  openingHours: "Su-Fr 10:00-18:00",
  foundingDate: "1962",
  url: business.siteUrl,
  image: `${business.siteUrl}/og/og.jpg`,
};

const langBoot = `try{var q=new URLSearchParams(location.search).get("lang"),s=localStorage.getItem("winio-lang"),l=q==="en"||q==="he"?q:s;if(l==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr"}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning className={`${heebo.variable} ${serif.variable} ${display.variable}`}>
      <head>
        {/* קובע שפה וכיוון עוד לפני שהדף מצויר, כדי שלא יהיה "קפיצה" מעברית לאנגלית */}
        <script dangerouslySetInnerHTML={{ __html: langBoot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
