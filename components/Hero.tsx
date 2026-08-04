"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WatchMark from "./WatchMark";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const watchWrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const parts = svgRef.current?.querySelectorAll("[data-part]");

      if (prefersReducedMotion) {
        gsap.set(watchWrapRef.current, { opacity: 1, scale: 1, y: 0 });
        gsap.set([headlineRef.current, subRef.current], { opacity: 1, y: 0 });
        return;
      }

      gsap.set(watchWrapRef.current, { opacity: 0, scale: 0.78, y: 60 });
      gsap.set([headlineRef.current, subRef.current], { opacity: 0, y: 24 });
      if (parts) gsap.set(parts, { x: 0, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // phase 1 — the video/watch centerpiece reveals, scale + fade + rise
      tl.to(watchWrapRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "power2.out",
        duration: 1,
      })
        // phase 2 — bold typographic statement lands
        .to(
          headlineRef.current,
          { opacity: 1, y: 0, ease: "power3.out", duration: 0.6 },
          "-=0.15"
        )
        .to(subRef.current, { opacity: 1, y: 0, ease: "power3.out", duration: 0.6 }, "-=0.4")
        .to(cueRef.current, { opacity: 0, duration: 0.3 }, "<")
        .to({}, { duration: 0.6 }) // hold
        // phase 3 — non-destructive exploded view: components drift apart
        .to(headlineRef.current, { opacity: 0, y: -20, duration: 0.4 }, "explode")
        .to(subRef.current, { opacity: 0, y: -10, duration: 0.4 }, "explode")
        .addLabel("explode");

      if (parts) {
        parts.forEach((el, i) => {
          const part = (el as SVGGElement).dataset.part;
          const offsets: Record<string, { x: number; y: number; scale?: number; opacity?: number }> = {
            case: { x: 0, y: -70, opacity: 0.5 },
            bezel: { x: -46, y: -30, opacity: 0.5 },
            crown: { x: 90, y: 0, opacity: 0.4 },
            dial: { x: 0, y: 8, opacity: 1 },
            hands: { x: 0, y: 46, opacity: 1 },
            movement: { x: 0, y: 96, opacity: 0.9 },
          };
          const target = part ? offsets[part] : undefined;
          if (!target) return;
          tl.to(
            el,
            {
              x: target.x,
              y: target.y,
              opacity: target.opacity ?? 1,
              transformOrigin: "300px 300px",
              ease: "power2.inOut",
              duration: 1,
            },
            "explode"
          );
        });
      }

      tl.to(sectionRef.current, { autoAlpha: 0, duration: 0.5 }, "explode+=0.6");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-ink"
    >
      <div
        ref={watchWrapRef}
        className="absolute inset-0 flex items-center justify-center"
      >
        <WatchMark ref={svgRef} className="h-[62vh] w-[62vh] max-w-[560px]" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <h1
          ref={headlineRef}
          className="font-display font-light text-bone text-[13vw] sm:text-[9vw] lg:text-[6.5vw] leading-[0.95] tracking-tight"
        >
          The measure of <span className="italic text-champagne-bright">time</span>,
          <br />
          held to a standard.
        </h1>
        <p
          ref={subRef}
          className="mt-6 max-w-md font-body font-light text-smoke text-sm sm:text-base tracking-wide"
        >
          Aurelio — cased in brushed steel, regulated by hand, worn for a
          lifetime.
        </p>
      </div>

      <div
        ref={cueRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-champagne/70"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-champagne to-transparent" />
      </div>
    </section>
  );
}
