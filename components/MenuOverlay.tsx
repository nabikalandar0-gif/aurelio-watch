"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";
import { useTheme } from "@/lib/ThemeContext";

export default function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  // lock body scroll while the overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { label: t.nav.collection, href: "#collection" },
    { label: t.nav.craft, href: "#craft" },
    { label: t.nav.heritage, href: "#heritage" },
    { label: t.nav.reserve, href: "#reserve" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] bg-ink flex flex-col"
        >
          <div className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-hairline">
            <span className="font-display text-lg tracking-[0.25em] text-bone">
              {t.brand.toUpperCase()}
            </span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="text-bone hover:text-champagne-bright transition-colors p-2"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col items-center justify-center gap-3 px-6">
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                className="font-display font-light text-4xl sm:text-6xl text-bone hover:text-champagne-bright transition-colors py-2"
              >
                {l.label}
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center justify-center gap-6 px-6 sm:px-10 py-8 border-t border-hairline">
            <button
              onClick={() => setLocale(locale === "en" ? "fa" : "en")}
              className="font-body text-xs tracking-[0.15em] uppercase text-smoke hover:text-champagne-bright transition-colors border border-hairline rounded-full px-4 py-2"
            >
              {locale === "en" ? "فارسی" : "English"}
            </button>
            <button
              onClick={toggleTheme}
              className="font-body text-xs tracking-[0.15em] uppercase text-smoke hover:text-champagne-bright transition-colors border border-hairline rounded-full px-4 py-2 flex items-center gap-2"
            >
              {theme === "night" ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M12 1v3M12 20v3M23 12h-3M4 12H1M20 4l-2 2M6 18l-2 2M20 20l-2-2M6 6 4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  Day mode
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  Night mode
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
