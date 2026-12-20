"use client";
import { useEffect, useState } from "react";
import { useContent } from "@/lib/i18n";
import { business } from "@/content";
import { scrollToTarget } from "@/lib/scroll";
import { waLink, WaIcon, PhoneIcon } from "./Booking";

// פס תחתון קבוע בנייד, אחרי הסרט: חיוג · WhatsApp · הזמינו טעימה
export default function MobileBar() {
  const { ui, booking } = useContent();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => {
      const pour = document.getElementById("pour");
      const r = pour?.getBoundingClientRect();
      const foot = document.querySelector("footer")?.getBoundingClientRect();
      setOn(!!r && r.top < window.innerHeight * 0.5 && !(foot && foot.top < window.innerHeight - 40));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const cell = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[0.7rem]";
  return (
    <nav
      aria-label={ui.menu}
      className={`fixed inset-x-0 bottom-0 z-40 flex border-t border-ruby/40 bg-ink/85 pb-[env(safe-area-inset-bottom)] text-ivory backdrop-blur-xl transition-transform duration-500 md:hidden ${on ? "translate-y-0" : "translate-y-full"}`}
    >
      <a href={`tel:${business.phoneIntl}`} className={cell}>
        <PhoneIcon className="h-5 w-5 text-candle" />
        {ui.call}
      </a>
      <a href={waLink(booking.waMsg(""))} target="_blank" rel="noopener noreferrer" className={cell}>
        <WaIcon className="h-5 w-5 text-[#5fe08f]" />
        {ui.whatsapp}
      </a>
      <button onClick={() => scrollToTarget("#booking")} className="m-1.5 flex-[1.4] rounded-full bg-wine text-sm font-medium">
        {ui.bookTasting}
      </button>
    </nav>
  );
}
