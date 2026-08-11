"use client";

import { motion } from "motion/react";

import { cutBladeVariants } from "@/lib/motion";

/**
 * The knife.
 *
 * Chef's-knife proportions: a squared handle, a bolster wider than the blade,
 * a straight spine, and a belly curving up to a slightly dropped point. Drawn
 * tip-down in a 48 × 640 box, centred on x = 24.
 *
 * The shape carries no timing of its own — it animates entirely from variants
 * inherited from `<KnifeCut>`, which is what lets one clock drive the line,
 * the widen and the descent as a single track.
 */

/** Heel → spine straight down → the short drop to the tip. */
const BLADE_D = "M15 132 H33 V468 C33 542 29.5 578 24 604 L15 548 V132 Z";
const BOLSTER_D = "M13 110 H35 V132 H13 Z";
const HANDLE_D = "M16 0 H32 V110 H16 Z";
/** The flat's specular — a hard-edged sliver hugging the spine side. */
const FLAT_D = "M16.5 133 V545 L19.5 551 V133 Z";
/** The bevel, where the cutting edge catches the light. */
const EDGE_D =
  "M32 133 V468 C32 540 28.8 576 24 602 L25.4 588 C30 560 31.6 528 31.6 468 V133 Z";

/**
 * Material highlights, deliberately hard-coded rather than added to `@theme`.
 * A fifth gold in the token block would be a brand decision, and one graphic
 * does not earn one.
 */
const STEEL_LIT = "#e8d5a3";

const MotionG = motion.g;

export function KnifeBlade() {
  return (
    // This wrapper is never transformed, so the blade's own transforms cannot
    // leak out and turn an ancestor into a containing block for the fixed
    // overlay above it.
    <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[58%] justify-center">
      <motion.svg
        viewBox="0 0 48 640"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMin meet"
        className="h-full w-auto"
        variants={cutBladeVariants()}
      >
        <defs>
          {/* Hard stops, not a soft gradient. The brand has no blurred
              shadows, so it has no soft light — two bands of rolled steel
              built from the existing golds. */}
          <linearGradient id="cut-steel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-gold-deep)" />
            <stop offset="0.42" stopColor="var(--color-gold-deep)" />
            <stop offset="0.42" stopColor="var(--color-gold)" />
            <stop offset="1" stopColor="var(--color-gold)" />
          </linearGradient>
        </defs>

        <MotionG style={{ transformOrigin: "24px 320px" }}>
          <path d={HANDLE_D} fill="var(--color-ink)" />
          <path d={BOLSTER_D} fill="var(--color-gold)" />
          <path d={BLADE_D} fill="url(#cut-steel)" />
          <path d={FLAT_D} fill={STEEL_LIT} />
          <path d={EDGE_D} fill="#ffffff" fillOpacity="0.9" />
        </MotionG>
      </motion.svg>
    </div>
  );
}
