"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { maskReveal, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motionTags, type MotionTagName } from "./motion-tag";

type TextRevealProps = {
  /**
   * One entry per visual line. Lines are authored explicitly rather than
   * split from a single string — Arabic must not be broken on whitespace, and
   * the display headlines are composed as deliberate two-line units in both
   * locales.
   */
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  as?: MotionTagName;
  stagger?: number;
  delay?: number;
};

/**
 * Masked typographic reveal — each line rises out of its own clip. This is the
 * cinematic headline entrance; it is not used for body copy.
 */
export function TextReveal({
  lines,
  className,
  lineClassName,
  as = "h2",
  stagger = 0.1,
  delay = 0,
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const Tag = motionTags[as];
  const lineVariants = maskReveal(reduced);

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(reduced ? 0.04 : stagger, delay)}
    >
      {lines.map((line, index) => (
        // The clip is what makes the line read as cut rather than faded.
        <span key={index} className="block overflow-hidden">
          <motion.span className={cn("block", lineClassName)} variants={lineVariants}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
