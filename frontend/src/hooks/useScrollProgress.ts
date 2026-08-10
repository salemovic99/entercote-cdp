"use client";

import { useScroll, useSpring, type MotionValue } from "motion/react";
import { useEffect, useState, type RefObject } from "react";

/**
 * Scroll progress (0 → 1) across a target element, smoothed by a spring.
 *
 * Used by the pinned "From fire to plate" section and the reading-progress
 * rule in the nav. Returns Motion values, so consumers drive `transform` /
 * `opacity` / `clip-path` off the compositor rather than re-rendering React on
 * every scroll frame.
 */
export function useScrollProgress(
  target?: RefObject<HTMLElement | null>,
  offset: [string, string] = ["start start", "end end"],
): { progress: MotionValue<number>; smooth: MotionValue<number> } {
  const { scrollYProgress } = useScroll(
    target
      ? // Motion's offset typing is narrower than the string forms it accepts.
        ({ target, offset } as Parameters<typeof useScroll>[0])
      : undefined,
  );

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return { progress: scrollYProgress, smooth };
}

/**
 * Whether the page has scrolled past a threshold. Drives the nav's transparent
 * → green transition. Deliberately a boolean, not a continuous value, so the
 * nav re-renders twice rather than on every frame.
 */
export function useScrolledPast(threshold: number = 24): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const update = () => setPassed(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return passed;
}
