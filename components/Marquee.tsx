"use client";
import { useContent } from "@/lib/i18n";

// פס טקסט שנע ברצף, באדום יין.
export default function Marquee() {
  const { marquee } = useContent();
  const row = [...marquee, ...marquee];
  return (
    <div dir="ltr" className="overflow-hidden bg-wine/85 py-5 text-white backdrop-blur-xl">
      <div className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center font-serif text-xl md:text-2xl">
            <span className="px-8">{t}</span>
            <span className="text-rose">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
