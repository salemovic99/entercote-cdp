"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  children: ReactNode;
  className?: string;
  /** Total vertical travel in px across the element's scroll range. */
  amount?: number;
};

/**
 * Vertical parallax driven by the element's own scroll range.
 *
 * The inner frame is over-sized by the travel distance so the parallax never
 * exposes an empty edge. Disabled entirely under reduced motion — parallax is
 * the first thing that should go.
 */
export function ParallaxImage({ children, className, amount = 80 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-amount / 2, amount / 2]);

  if (reduced) {
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        <div className="h-full w-full">{children}</div>
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        style={{ y, height: `calc(100% + ${amount}px)`, marginTop: `-${amount / 2}px` }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
