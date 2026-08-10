"use client";

import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motionTags, type MotionTagName } from "./motion-tag";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical travel in px. Collapsed to 0 under reduced motion. */
  distance?: number;
  delay?: number;
  as?: MotionTagName;
};

/**
 * The default entrance for any block of content. Fades and lifts once, when
 * the block first enters the viewport.
 */
export function SectionReveal({
  children,
  className,
  distance = 32,
  delay = 0,
  as = "div",
}: SectionRevealProps) {
  const reduced = useReducedMotion();
  const Tag = motionTags[as];

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp(distance, reduced)}
      transition={{ delay: reduced ? 0 : delay }}
    >
      {children}
    </Tag>
  );
}
