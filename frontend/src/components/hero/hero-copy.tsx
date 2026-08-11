"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cutFadeVariants, cutLineVariants } from "@/lib/motion";

type HeroCopyProps = {
  eyebrow: string;
  wordmark: string;
  /** Authored as explicit visual lines — never split on whitespace, because
   *  Arabic must not break on it and both locales are composed deliberately. */
  lines: readonly [string, string];
  storyHref: string;
  storyLabel: string;
  reserveHref: string;
  reserveLabel: string;
};

/**
 * The title card.
 *
 * Every element here animates from variants inherited from `<KnifeCut>` — none
 * of them carries an `animate` prop, which is what keeps the whole sequence on
 * one clock. The five animated units are siblings at a single level so the
 * parent's `staggerChildren` walks them in reading order.
 *
 * Colour is decided by measurement, not taste. Against the brightest region of
 * the macro (the pale sauce, ~#e8d8b8) under the 65% ink scrim, gold lands at
 * 3.26:1 — enough for large display text, nowhere near enough for the eyebrow.
 * So the eyebrow and the two statement lines are white, and gold is spent only
 * on the wordmark, where the large-text threshold applies.
 */
export function HeroCopy({
  eyebrow,
  wordmark,
  lines,
  storyHref,
  storyLabel,
  reserveHref,
  reserveLabel,
}: HeroCopyProps) {
  const line = cutLineVariants();

  return (
    <div className="mx-auto max-w-4xl text-center">
      <motion.p data-cut-copy className="u-meta text-paper" variants={cutFadeVariants(16)}>
        {eyebrow}
      </motion.p>

      {/* Sized well below the old hero's 9vw: "The perfect moment." is twice
          the length of "of steak.", and the Arabic display face sets ~40%
          taller again at the same size. */}
      <h1
        id="hero-heading"
        className="u-display mt-7 text-[clamp(2.25rem,6.5vw,5.5rem)]"
      >
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span data-cut-copy className="block text-gold" variants={line}>
            {wordmark}
          </motion.span>
        </span>
        <span className="mt-2 block overflow-hidden pb-[0.06em]">
          <motion.span data-cut-copy className="block text-paper" variants={line}>
            {lines[0]}
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span data-cut-copy className="block text-paper" variants={line}>
            {lines[1]}
          </motion.span>
        </span>
      </h1>

      <motion.div
        data-cut-copy
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        variants={cutFadeVariants()}
      >
        {/* The one primary action on the screen. Gold ground, black ink, 8.08:1. */}
        <Button asChild variant="accent" size="lg">
          <Link href={reserveHref}>{reserveLabel}</Link>
        </Button>

        {/* The variant that exists precisely for a black or green ground. */}
        <Button asChild variant="onDark" size="lg">
          <Link href={storyHref}>{storyLabel}</Link>
        </Button>
      </motion.div>
    </div>
  );
}
