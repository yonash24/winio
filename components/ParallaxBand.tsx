import Reveal from "./Reveal";

// רצועת כותרת וכרטיסיות זכוכית שעולה מעל הסרט שברקע.
export default function ParallaxBand({
  eyebrow,
  title,
  facts,
}: {
  frame?: number;
  eyebrow: string;
  title: string;
  facts: { k: string; v: string }[];
}) {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center px-6 py-24">
      <div className="relative mx-auto max-w-4xl text-center text-white">
        <Reveal>
          <p className="mb-5 flex items-center justify-center gap-4 text-sm tracking-[0.25em] text-white/85 ltr:uppercase">
            <span className="h-px w-10 bg-rose" />
            {eyebrow}
            <span className="h-px w-10 bg-rose" />
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight [text-shadow:0_4px_40px_rgba(0,0,0,0.6)] md:text-7xl">{title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={i} delay={200 + i * 150}>
              <div className="rounded-2xl border border-white/25 bg-white/10 px-6 py-6 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl">
                <p className="text-xs tracking-[0.25em] text-white/70 ltr:uppercase">{f.k}</p>
                <p className="mt-2 font-serif text-2xl">{f.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
