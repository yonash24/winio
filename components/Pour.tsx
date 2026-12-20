"use client";
import Marquee from "./Marquee";

// #pour: המעבר מהסרט לאתר. אין כאן תוכן: הגלילה בסקשן הזה מניעה את ההצפה (WineFlood),
// וה-marquee צף על פני השטח בסופה.
export default function Pour() {
  return (
    <section id="pour" aria-hidden className="relative h-[130svh] md:h-[160svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-float className="absolute inset-x-0 top-0 will-change-transform">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
