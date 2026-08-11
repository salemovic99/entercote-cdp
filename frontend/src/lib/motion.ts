import type { Transition, Variants } from "motion/react";

/**
 * Centralised motion vocabulary.
 *
 * Two rules hold everywhere:
 *  1. Only `transform`, `opacity` and `clip-path` are animated. Never `width`,
 *     `height`, `top` or `left` — those force layout on every frame.
 *  2. Horizontal offsets are always expressed as `offset * sign`, where sign
 *     comes from `useDirection()`. No variant hard-codes a reading direction.
 */

/** Refined ease-out from the brand guideline. */
export const easeBrand = [0.22, 0.61, 0.36, 1] as const;

/** Heavier ease for curtains and full-viewport wipes. */
export const easeCurtain = [0.76, 0, 0.24, 1] as const;

export const durations = {
  fast: 0.28,
  base: 0.6,
  slow: 0.9,
  curtain: 1.1,
} as const;

export const transitions = {
  base: { duration: durations.base, ease: easeBrand },
  slow: { duration: durations.slow, ease: easeBrand },
  fast: { duration: durations.fast, ease: easeBrand },
  curtain: { duration: durations.curtain, ease: easeCurtain },
} satisfies Record<string, Transition>;

/** Shortened, movement-free transition used when reduced motion is requested. */
export const reducedTransition: Transition = { duration: 0.2, ease: "linear" };

/* ---- Reveals ------------------------------------------------------------ */

export function fadeUp(distance: number = 32, reduced: boolean = false): Variants {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduced ? reducedTransition : transitions.base,
    },
  };
}

/** Direction-aware horizontal reveal. Pass `sign` from `useDirection()`. */
export function slideIn(distance: number, sign: 1 | -1, reduced: boolean = false): Variants {
  return {
    hidden: { opacity: 0, x: reduced ? 0 : distance * sign },
    visible: {
      opacity: 1,
      x: 0,
      transition: reduced ? reducedTransition : transitions.base,
    },
  };
}

/**
 * Masked typography reveal — the line rises out of an overflow-hidden clip
 * rather than fading, which is what makes the display headlines feel cut
 * rather than faded in.
 */
export function maskReveal(reduced: boolean = false): Variants {
  return {
    hidden: { y: reduced ? 0 : "110%", opacity: reduced ? 0 : 1 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: reduced ? reducedTransition : { duration: 0.85, ease: easeCurtain },
    },
  };
}

/** Image reveal by clip-path wipe, running along the reading direction. */
export function clipReveal(sign: 1 | -1, reduced: boolean = false): Variants {
  const from = sign === 1 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

  return {
    hidden: { clipPath: reduced ? "inset(0 0 0 0)" : from, opacity: reduced ? 0 : 1 },
    visible: {
      clipPath: "inset(0 0 0 0)",
      opacity: 1,
      transition: reduced ? reducedTransition : { duration: 1, ease: easeCurtain },
    },
  };
}

/* ---- Stagger ------------------------------------------------------------ */

export function staggerContainer(stagger: number = 0.08, delay: number = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

/* ---- Viewport ------------------------------------------------------------ */

/** Shared `whileInView` config so every section reveals at the same trigger. */
export const viewportOnce = { once: true, amount: 0.25 } as const;
