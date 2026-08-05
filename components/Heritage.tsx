"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/LocaleContext";

export default function Heritage() {
  const { t } = useLocale();

  return (
    <section id="heritage" className="relative bg-ink px-6 sm:px-10 py-28 border-y border-hairline">
      <div className="mx-auto max-w-6xl grid grid-cols-2 sm:grid-cols-4 gap-10">
        {t.heritage.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center sm:text-start"
          >
            <p className="font-display font-light text-4xl sm:text-5xl text-champagne-bright">
              {s.value}
            </p>
            <p className="mt-2 font-body text-xs tracking-wide text-smoke">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
