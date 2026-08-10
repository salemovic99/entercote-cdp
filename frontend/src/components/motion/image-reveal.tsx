"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clipReveal, easeCurtain, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Adds a slow counter-scale so the frame settles rather than snapping. */
  settle?: boolean;
};

/**
 * Reveals its contents with a clip-path wipe that runs along the reading
 * direction, plus an optional inner counter-scale.
 *
 * `clip-path` and `transform` are both compositor properties, so the wipe runs
 * off the main thread.
 */
export function ImageReveal({ children, className, delay = 0, settle = true }: ImageRevealProps) {
  const { sign } = useDirection();
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={clipReveal(sign, reduced)}
      transition={{ delay: reduced ? 0 : delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduced || !settle ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, ease: easeCurtain, delay: reduced ? 0 : delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
