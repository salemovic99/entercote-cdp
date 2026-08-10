"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Scroll cue: a gold rule that travels down its own track on a loop.
 *
 * Purely decorative, so it is hidden from assistive technology and frozen
 * under reduced motion rather than animated more slowly.
 */
export function HeroScrollCue({ label }: { label: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-8 end-5 hidden items-center gap-4 sm:end-8 md:flex"
    >
      <span className="u-meta text-white/60">{label}</span>
      <span className="relative block h-16 w-px overflow-hidden bg-white/25">
        {reduced ? (
          <span className="absolute inset-x-0 top-0 block h-1/3 bg-gold" />
        ) : (
          <motion.span
            className="absolute inset-x-0 block h-1/3 bg-gold"
            initial={{ y: "-100%" }}
            animate={{ y: "300%" }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </span>
    </div>
  );
}
