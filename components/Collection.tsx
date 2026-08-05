"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

export default function Collection() {
  const { t } = useLocale();
  const [active, setActive] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<number, boolean>>({});

  return (
    <section id="collection" className="relative bg-ink px-6 sm:px-10 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-16 border-b border-hairline pb-8">
          <div>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-champagne mb-3">
              {t.collection.label}
            </p>
            <h2 className="font-display font-light text-4xl sm:text-5xl text-bone">
              {t.collection.title}
            </h2>
          </div>
        </div>

        {/* accordion gallery — the card under the cursor widens, the rest compress */}
        <div
          className="flex flex-col sm:flex-row gap-1 h-[560px] sm:h-[520px]"
          onMouseLeave={() => setActive(null)}
        >
          {t.collection.pieces.map((piece, i) => {
            const isActive = active === i;
            return (
              <motion.article
                key={piece.name}
                onMouseEnter={() => setActive(i)}
                animate={{ flexGrow: isActive ? 2.4 : 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-sm border border-hairline bg-charcoal cursor-pointer flex-1 min-h-[160px]"
              >
                {!broken[i] ? (
                  <img
                    src={piece.image}
                    alt={piece.name}
                    onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display italic text-smoke text-sm">
                      {t.collection.placeholder}
                    </span>
                  </div>
                )}

                {/* gradient scrim so text stays legible over any photo */}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

                <motion.div
                  animate={{ opacity: isActive ? 1 : 0.85 }}
                  className="absolute inset-x-0 bottom-0 p-6 sm:p-8"
                >
                  <span className="block h-px w-8 bg-champagne mb-4 origin-left rtl:origin-right" />
                  <h3 className="font-display font-light text-2xl sm:text-3xl text-bone">
                    {piece.name}
                  </h3>
                  <motion.div
                    animate={{ opacity: isActive ? 1 : 0, height: isActive ? "auto" : 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2 font-body text-xs text-smoke tracking-wide">
                      {piece.detail}
                    </p>
                    <p className="mt-3 font-body text-xs text-champagne tracking-[0.15em] uppercase">
                      {piece.price}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
