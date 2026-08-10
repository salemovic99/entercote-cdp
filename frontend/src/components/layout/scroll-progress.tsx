"use client";

import { motion, useScroll, useSpring } from "motion/react";

import { useDirection } from "@/hooks/useDirection";

/**
 * Reading-progress bar across the very top of the viewport.
 *
 * Driven by `scaleX` off a spring-smoothed scroll value, so the fill runs on
 * the compositor and never re-renders React. It grows from the reading-start
 * edge — left in English, right in Arabic.
 *
 * Deliberately kept under reduced motion: this is an informational indicator
 * of position, not decoration. The spring is dropped in that case so it tracks
 * scroll exactly rather than easing.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { isRtl } = useDirection();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      // Above the header stack so the bar is never covered by it.
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gold motion-reduce:transition-none rtl:origin-right"
      style={{ scaleX }}
      // The bar duplicates information the scrollbar already conveys, so it is
      // decorative to assistive technology.
      aria-hidden="true"
      // `origin-left` / `rtl:origin-right` handle the visual direction; this
      // keeps the transform box correct if the class order ever changes.
      data-direction={isRtl ? "rtl" : "ltr"}
    />
  );
}
