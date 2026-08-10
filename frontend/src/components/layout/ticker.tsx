"use client";

import { motion } from "motion/react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The ticker strip beneath the hero — a green band of gold metadata, carried
 * over from the brutalist reference and recoloured to the brand.
 *
 * The track holds two identical copies of the item list and translates by
 * exactly -50%, so the loop is seamless. Travel follows the reading direction:
 * content moves toward the start edge, which is leftward in English and
 * rightward in Arabic.
 *
 * Decorative, so the whole strip is hidden from assistive technology — the
 * same phrases appear as real content further down the page. Under reduced
 * motion the marquee becomes a static, wrapped row.
 */
export function Ticker({ items }: { items: readonly string[] }) {
  const reduced = useReducedMotion();
  const { sign } = useDirection();

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="border-y border-gold/35 bg-green py-3.5 text-white"
      >
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-2 px-5 sm:px-8">
          {items.map((item) => (
            <TickerItem key={item} label={item} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-gold/35 bg-green py-3.5 text-white"
    >
      <motion.div
        className="flex w-max items-center gap-8 pe-8"
        animate={{ x: `${-50 * sign}%` }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        {/* Two copies: the translate lands the second exactly where the first
            began, so there is no visible reset. */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8">
            {items.map((item) => (
              <TickerItem key={`${copy}-${item}`} label={item} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TickerItem({ label }: { label: string }) {
  return (
    <span className="flex shrink-0 items-center gap-8">
      <span className="u-meta whitespace-nowrap text-gold-200">{label}</span>
      <span className="block size-1 shrink-0 bg-gold" />
    </span>
  );
}
