"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="reserve" className="relative bg-charcoal px-6 sm:px-10 py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-champagne mb-4">
          Private viewing
        </p>
        <h2 className="font-display font-light text-4xl sm:text-6xl text-bone leading-tight">
          Try one on, before you own one.
        </h2>
        <p className="mt-5 font-body text-sm text-smoke max-w-md mx-auto">
          Reserve a seat at our atelier and a watchmaker will walk you
          through the collection in person.
        </p>

        {submitted ? (
          <p className="mt-10 font-display italic text-xl text-champagne-bright">
            Reserved. We&apos;ll be in touch within one business day.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="flex-1 bg-transparent border border-hairline rounded-full px-5 py-3 text-sm text-bone placeholder:text-smoke focus:border-champagne outline-none transition-colors"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-champagne text-ink font-body text-xs tracking-[0.15em] uppercase rounded-full px-6 py-3 whitespace-nowrap"
            >
              Reserve a seat
            </motion.button>
          </form>
        )}
      </div>

      <footer className="mx-auto max-w-6xl mt-32 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-sm tracking-[0.25em] text-smoke">
          AURELIO
        </span>
        <p className="font-body text-[11px] text-smoke/70">
          © {new Date().getFullYear()} Aurelio Manufacture. Le Locle,
          Switzerland.
        </p>
      </footer>
    </section>
  );
}
