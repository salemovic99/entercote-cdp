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

/* ---- The cut ------------------------------------------------------------
 *
 * The knife-cut device: a green screen, a gold line that widens into a blade,
 * the blade descending, and the screen splitting along the cut to reveal what
 * was behind it.
 *
 * Every number below is seconds from the start of the run, and every variant
 * derives its delay from here — so the beats retune in one place rather than
 * in five components. That single fact is what makes this reusable as a
 * section transition later without redesigning it.
 */

export type CutPhase = "sealed" | "cut" | "rest";

export const cutTimeline = {
  /** The green holds before anything moves. Long enough to read as a chosen
   *  first frame, short enough not to read as a broken page. */
  line: { at: 0.12, duration: 0.44 },
  /** The line widens into the blade. Overlaps the draw by 60ms — no dead frame. */
  blade: { at: 0.5, duration: 0.38 },
  /** The descent. */
  descent: { at: 0.86, duration: 0.62 },
  /** A gold rule left in the blade's wake, trailing the tip by 60ms. */
  kerf: { at: 0.92, duration: 0.56 },
  /** The halves hinge open, then slide clear. Begins while the blade is still
   *  in the lower third, so the cut opens BEHIND the knife rather than after it. */
  split: { at: 1.32, hinge: 0.28, slide: 0.62 },
  /** The blade fades once it has already cleared the bottom edge. */
  bladeOut: { at: 1.48, duration: 0.3 },
  /** The copy. */
  copy: { at: 2.06, stagger: 0.09 },
  /** Everything at rest. Also the fallback timer that ends the run. */
  end: 3.02,
} as const;

/**
 * One half of the split screen.
 *
 * `edge` is geometry, not reading direction: -1 is the half to the left of the
 * cut, +1 the half to the right. It is deliberately NOT multiplied by the
 * direction sign — a vertical cut is physically symmetric, and mirroring it in
 * Arabic would be a no-op that only added a dependency.
 *
 * The rotate is what makes this read as a cut rather than a pair of sliding
 * doors: each half hinges about its bottom inner corner, so the gap opens as a
 * wedge from the top, trailing the descending tip.
 */
export function cutHalfVariants(edge: -1 | 1): Variants {
  const open = { x: `${100 * edge}%`, rotate: 2.4 * edge };

  return {
    sealed: { x: "0%", rotate: 0 },
    cut: {
      ...open,
      transition: {
        rotate: { delay: cutTimeline.split.at, duration: cutTimeline.split.hinge, ease: easeBrand },
        x: {
          delay: cutTimeline.split.at + 0.1,
          duration: cutTimeline.split.slide,
          ease: easeCurtain,
        },
      },
    },
    // No `transition` key — the settle speed comes from the <MotionConfig>
    // wrapper, so a skip and a reduced-motion jump share one definition.
    rest: open,
  };
}

/**
 * The blade, as a single keyframed track.
 *
 * `scaleX` from 0.045 to 1 is not a trick standing in for a path morph — a
 * knife seen edge-on IS a thin vertical line, and rotating it flat-on is
 * orthographically exactly this scale. The squash is the foreshortening.
 *
 * `y` is a percentage of the blade's own height, so the descent scales with
 * the viewport and never needs a pixel value.
 */
export function cutBladeVariants(): Variants {
  const start = cutTimeline.line.at;
  const total = cutTimeline.bladeOut.at + cutTimeline.bladeOut.duration - start;
  const at = (t: number) => (t - start) / total;

  return {
    sealed: { opacity: 0, scaleX: 0.045, scaleY: 0, y: "-6%" },
    cut: {
      opacity: [0, 1, 1, 1, 0],
      scaleX: [0.045, 0.045, 1, 1, 1],
      scaleY: [0, 1, 1, 1, 1],
      y: ["-6%", "-6%", "-6%", "178%", "215%"],
      transition: {
        delay: start,
        duration: total,
        times: [0, at(0.56), at(0.88), at(1.48), 1],
        ease: [easeBrand, easeBrand, easeCurtain, easeBrand],
      },
    },
    rest: { opacity: 0 },
  };
}

/** The gold rule the blade leaves in its wake, drawn from the top. */
export function cutKerfVariants(): Variants {
  return {
    sealed: { scaleY: 0, opacity: 0 },
    cut: {
      scaleY: [0, 1, 1],
      opacity: [1, 1, 0],
      transition: {
        delay: cutTimeline.kerf.at,
        duration: cutTimeline.kerf.duration + 0.24,
        times: [0, cutTimeline.kerf.duration / (cutTimeline.kerf.duration + 0.24), 1],
        ease: [easeCurtain, easeBrand],
      },
    },
    rest: { opacity: 0 },
  };
}

/**
 * A display line rising out of its own clip, on the cut's phase names.
 *
 * This is `maskReveal` retuned for the cut — the line reads as sliced rather
 * than faded, which is the whole point of echoing the blade in the type.
 */
export function cutLineVariants(): Variants {
  return {
    sealed: { y: "110%" },
    cut: { y: "0%", transition: { duration: 0.85, ease: easeCurtain } },
    rest: { y: "0%" },
  };
}

/** Everything in the copy that lifts rather than unmasks. */
export function cutFadeVariants(distance: number = 20): Variants {
  return {
    sealed: { opacity: 0, y: distance },
    cut: { opacity: 1, y: 0, transition: transitions.base },
    rest: { opacity: 1, y: 0 },
  };
}

/** The hero copy, staggered in once the image is alone on screen. */
export function cutCopyVariants(): Variants {
  return {
    sealed: {},
    cut: {
      transition: {
        delayChildren: cutTimeline.copy.at,
        staggerChildren: cutTimeline.copy.stagger,
      },
    },
    rest: {},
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
