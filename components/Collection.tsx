"use client";

import { motion } from "framer-motion";

const PIECES = [
  {
    name: "The Meridian",
    detail: "41mm · Black sunburst · Champagne hands",
    price: "from €6,400",
  },
  {
    name: "The Sovereign",
    detail: "39mm · Slate dial · Steel bracelet",
    price: "from €7,150",
  },
  {
    name: "The Reserve",
    detail: "42mm · Charcoal dial · Leather strap",
    price: "from €8,900",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="relative bg-ink px-6 sm:px-10 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-16 border-b border-hairline pb-8">
          <div>
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-champagne mb-3">
              Collection
            </p>
            <h2 className="font-display font-light text-4xl sm:text-5xl text-bone">
              Three cases. One standard.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-hairline">
          {PIECES.map((piece, i) => (
            <motion.article
              key={piece.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              whileHover="hover"
              className="group relative bg-ink p-8 sm:p-10"
            >
              <motion.div
                variants={{ hover: { scale: 1.03 } }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[3/4] rounded-sm border border-hairline bg-charcoal flex items-center justify-center overflow-hidden"
              >
                <span className="font-display italic text-smoke text-sm">
                  {/* image placeholder — drop a product still here */}
                  reference image
                </span>
              </motion.div>

              <motion.span
                variants={{ hover: { scaleX: 1 } }}
                initial={false}
                className="absolute left-8 sm:left-10 top-8 sm:top-10 h-px w-8 bg-champagne origin-left scale-x-0"
              />

              <h3 className="mt-6 font-display font-light text-2xl text-bone">
                {piece.name}
              </h3>
              <p className="mt-2 font-body text-xs text-smoke tracking-wide">
                {piece.detail}
              </p>
              <p className="mt-4 font-body text-xs text-champagne tracking-[0.15em] uppercase">
                {piece.price}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
