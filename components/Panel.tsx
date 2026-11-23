// פאנל זכוכית גדול שעולה מעל הסרט. tone="white": לבן שקוף. tone="wine": אדום יין שקוף.
export default function Panel({
  tone = "white",
  className = "",
  children,
}: {
  tone?: "white" | "wine";
  className?: string;
  children: React.ReactNode;
}) {
  const t =
    tone === "white"
      ? "border-white/60 bg-white/90 text-ink"
      : "border-white/20 bg-wine/80 text-white";
  return (
    <div
      className={`mx-auto max-w-7xl rounded-[1.75rem] border px-6 py-14 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-2xl md:rounded-[2.5rem] md:px-14 md:py-20 ${t} ${className}`}
    >
      {children}
    </div>
  );
}
