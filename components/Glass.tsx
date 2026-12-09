"use client";
import { useContent } from "@/lib/i18n";

// כרטיסיית "זכוכית": שקופה למחצה, מטשטשת את מה שמאחוריה, עם צל וקו אדום עדין בצד.
export function GlassCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="relative min-w-[10.5rem] overflow-hidden rounded-2xl border border-white/20 bg-white/[0.08] px-6 py-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl md:min-w-[13rem] md:px-7 md:py-5">
      <span className="absolute inset-y-3 start-0 w-[3px] rounded-full bg-gradient-to-b from-rose to-wine" />
      <p className="text-[0.7rem] tracking-[0.25em] text-white/65 ltr:uppercase md:text-xs">{label}</p>
      <p className="mt-1 font-serif text-2xl font-medium text-white md:text-3xl">{value}</p>
    </div>
  );
}

export function PillButton({
  children,
  onClick,
  primary = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  primary?: boolean;
}) {
  const { ui } = useContent();
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-full px-9 py-3.5 text-base font-medium tracking-wide text-white transition duration-300 hover:-translate-y-0.5 md:text-lg ${
        primary
          ? "animate-glow bg-gradient-to-b from-[#a82340] to-wine ring-1 ring-white/30"
          : "border border-white/35 bg-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl hover:bg-white/20"
      }`}
    >
      {primary && (
        <span className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      )}
      <span className="relative flex items-center gap-3">
        {children}
        <span className="transition-transform duration-300 group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5">{ui.arrow}</span>
      </span>
    </button>
  );
}
