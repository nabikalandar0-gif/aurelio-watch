"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Heritage", href: "#heritage" },
  { label: "Reserve", href: "#reserve" },
];

export default function Header() {
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(navRef.current, { autoAlpha: 0, y: -12 });
      ScrollTrigger.create({
        trigger: "#manifesto",
        start: "top 85%",
        end: "bottom top",
        onEnter: () => gsap.to(navRef.current, { autoAlpha: 1, y: 0, duration: 0.5 }),
        onLeaveBack: () => gsap.to(navRef.current, { autoAlpha: 0, y: -12, duration: 0.4 }),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5 backdrop-blur-sm bg-ink/60 border-b border-hairline"
    >
      <span className="font-display text-lg tracking-[0.25em] text-bone">
        AURELIO
      </span>
      <nav className="hidden sm:flex items-center gap-8">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="font-body text-xs tracking-[0.15em] uppercase text-smoke hover:text-champagne-bright transition-colors"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="#reserve"
        className="font-body text-xs tracking-[0.15em] uppercase text-champagne border border-champagne/40 rounded-full px-4 py-2 hover:bg-champagne hover:text-ink transition-colors"
      >
        Reserve
      </a>
    </header>
  );
}
