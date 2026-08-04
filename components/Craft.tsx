"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  {
    n: "01",
    title: "Casing",
    body: "316L surgical steel is turned, brushed, and polished by hand across eleven separate passes.",
  },
  {
    n: "02",
    title: "Movement",
    body: "A Swiss automatic caliber is regulated across six positions before it ever sees a dial.",
  },
  {
    n: "03",
    title: "Dial & hands",
    body: "Indices are applied one at a time under magnification; dauphine hands are hand-blued.",
  },
  {
    n: "04",
    title: "Finishing",
    body: "Every case is timed for 96 hours, then paired for life with the movement inside it.",
  },
];

export default function Craft() {
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="craft" className="relative bg-charcoal px-6 sm:px-10 py-32">
      <div className="mx-auto max-w-4xl">
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-champagne mb-3">
          Craft
        </p>
        <h2 className="font-display font-light text-4xl sm:text-5xl text-bone mb-16">
          Four stages. No shortcuts.
        </h2>

        <div className="flex flex-col">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              ref={(el) => {
                rowsRef.current[i] = el;
              }}
              className="grid grid-cols-[auto_1fr] sm:grid-cols-[100px_1fr_1fr] gap-4 sm:gap-10 items-baseline py-8 border-t border-hairline last:border-b"
            >
              <span className="font-display italic text-2xl text-champagne">
                {step.n}
              </span>
              <h3 className="font-display font-light text-xl sm:text-2xl text-bone">
                {step.title}
              </h3>
              <p className="font-body text-sm text-smoke leading-relaxed max-w-md">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
