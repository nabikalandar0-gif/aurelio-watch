"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/LocaleContext";
import { useTheme } from "@/lib/ThemeContext";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
  const navRef = useRef<HTMLElement>(null);
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <>
      <header
        ref={navRef}
        className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5 backdrop-blur-sm bg-ink/60 border-b border-hairline"
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="text-bone hover:text-champagne-bright transition-colors p-1"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
          <span className="font-display text-lg tracking-[0.25em] text-bone">
            {t.brand.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle day/night mode"
            className="text-smoke hover:text-champagne-bright transition-colors p-2 border border-hairline rounded-full"
          >
            {theme === "night" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 1v3M12 20v3M23 12h-3M4 12H1M20 4l-2 2M6 18l-2 2M20 20l-2-2M6 6 4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </button>
          <button
            onClick={() => setLocale(locale === "en" ? "fa" : "en")}
            className="font-body text-xs tracking-[0.1em] uppercase text-smoke hover:text-champagne-bright transition-colors border border-hairline rounded-full px-3 py-1.5"
            aria-label="Toggle language"
          >
            {locale === "en" ? "فا" : "EN"}
          </button>
          <a
            href="#reserve"
            className="font-body text-xs tracking-[0.15em] uppercase text-champagne border border-champagne/40 rounded-full px-4 py-2 hover:bg-champagne hover:text-ink transition-colors"
          >
            {t.nav.reserve}
          </a>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
