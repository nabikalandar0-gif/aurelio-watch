"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/LocaleContext";
import FrameSequence, { FrameSequenceHandle } from "./FrameSequence";

const FRAME_COUNT = 24;
const framePath = (i: number) => `/sequence/frame-${String(i).padStart(2, "0")}.svg`;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const watchWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<FrameSequenceHandle>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const { t } = useLocale();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(watchWrapRef.current, { opacity: 1, scale: 1, y: 0 });
        gsap.set([headlineRef.current, subRef.current], { opacity: 1, y: 0 });
        frameRef.current?.draw(0.5);
        return;
      }

      gsap.set(watchWrapRef.current, { opacity: 0, scale: 0.78, y: 60 });
      gsap.set([headlineRef.current, subRef.current], { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => frameRef.current?.draw(self.progress),
        },
      });

      tl.to(watchWrapRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        ease: "power2.out",
        duration: 1,
      })
        .to(
          headlineRef.current,
          { opacity: 1, y: 0, ease: "power3.out", duration: 0.6 },
          "-=0.15"
        )
        .to(subRef.current, { opacity: 1, y: 0, ease: "power3.out", duration: 0.6 }, "-=0.4")
        .to(cueRef.current, { opacity: 0, duration: 0.3 }, "<")
        .to({}, { duration: 0.6 })
        .to(headlineRef.current, { opacity: 0, y: -20, duration: 0.4 }, "hold")
        .to(subRef.current, { opacity: 0, y: -10, duration: 0.4 }, "hold")
        .addLabel("hold")
        .to({}, { duration: 0.8 })
        .to(sectionRef.current, { autoAlpha: 0, duration: 0.5 });
    }, sectionRef);

    return () => ctx.revert();
  }, [t]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-ink"
    >
      <div
        ref={watchWrapRef}
        className="absolute inset-0 flex items-center justify-center"
      >
        <FrameSequence
          ref={frameRef}
          frameCount={FRAME_COUNT}
          path={framePath}
          className="h-[62vh] w-[62vh] max-w-[560px]"
        />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <h1
          ref={headlineRef}
          className="font-display font-light text-bone text-[13vw] sm:text-[9vw] lg:text-[6.5vw] leading-[0.95] tracking-tight"
        >
          {t.hero.headlinePre}{" "}
          <span className="italic text-champagne-bright">{t.hero.headlineEmph}</span>
          {t.hero.headlinePost}
        </h1>
        <p
          ref={subRef}
          className="mt-6 max-w-md font-body font-light text-smoke text-sm sm:text-base tracking-wide"
        >
          {t.hero.sub}
        </p>
      </div>

      <div
        ref={cueRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-champagne/70"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase">
          {t.hero.scroll}
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-champagne to-transparent" />
      </div>
    </section>
  );
}
