"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(linesRef.current, { opacity: 0.15 });
      gsap.to(linesRef.current, {
        opacity: 1,
        stagger: 0.15,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 20%",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const words = [
    "Every",
    "Aurelio",
    "movement",
    "is",
    "regulated",
    "by",
    "a",
    "single",
    "watchmaker,",
    "cased",
    "once,",
    "and",
    "worn",
    "for",
    "decades",
    "—",
    "not",
    "replaced",
    "with",
    "seasons.",
  ];

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative bg-ink px-6 sm:px-10 py-40 sm:py-56"
    >
      <div className="mx-auto max-w-4xl">
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-champagne mb-8">
          Manifesto
        </p>
        <p className="font-display font-light text-3xl sm:text-5xl lg:text-6xl leading-[1.25] text-bone">
          {words.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                linesRef.current[i] = el;
              }}
              className="inline-block mr-3"
            >
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
