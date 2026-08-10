"use client";

import { motion } from "motion/react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The black ticker strip under the hero — the reference's `PRIME CUTS ONLY //
 * SECRET SAUCE //` band.
 *
 * The track holds two identical copies of the list and translates by exactly
 * -50%, so the loop is seamless. Travel follows the reading direction.
 *
 * Decorative, so the strip is hidden from assistive technology — every phrase
 * appears as real content further down the page. Under reduced motion it
 * becomes a static wrapped row rather than a slower marquee.
 */
export function Ticker({ items }: { items: readonly string[] }) {
  const reduced = useReducedMotion();
  const { sign } = useDirection();

  if (reduced) {
    return (
      <div aria-hidden="true" className="border-y-3 border-ink bg-ink py-3">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-1.5 px-4 sm:px-6">
          {items.map((item) => (
            <TickerItem key={item} label={item} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y-3 border-ink bg-ink py-3">
      <motion.div
        className="flex w-max items-center"
        animate={{ x: `${-50 * sign}%` }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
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
    <span className="flex shrink-0 items-center gap-6 px-6">
      <span className="u-meta whitespace-nowrap text-paper">{label}</span>
      <span aria-hidden="true" className="u-meta text-accent-soft">
        {"//"}
      </span>
    </span>
  );
}
