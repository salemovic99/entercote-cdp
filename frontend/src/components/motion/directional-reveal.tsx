"use client";

import type { ReactNode } from "react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { slideIn, viewportOnce } from "@/lib/motion";
import type { Direction } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { motionTags, type MotionTagName } from "./motion-tag";

type DirectionalRevealProps = {
  children: ReactNode;
  className?: string;
  /**
   * Overrides the ambient reading direction. Left unset — the normal case —
   * the component follows the active locale, so the same call site slides
   * left-to-right in English and right-to-left in Arabic.
   */
  direction?: Direction;
  /** Travel distance in px, before the direction sign is applied. */
  distance?: number;
  /** Reverses the travel, for the trailing half of a two-column composition. */
  reverse?: boolean;
  delay?: number;
  as?: MotionTagName;
};

/**
 * Horizontal reveal that understands text direction.
 *
 * The offset is computed as `distance * sign`, so nothing here hard-codes a
 * side. An `IMAGE → TEXT → CTA` row in English becomes `CTA ← TEXT ← IMAGE` in
 * Arabic, and each element still travels inward from its own outer edge.
 */
export function DirectionalReveal({
  children,
  className,
  direction,
  distance = 64,
  reverse = false,
  delay = 0,
  as = "div",
}: DirectionalRevealProps) {
  const ambient = useDirection();
  const reduced = useReducedMotion();
  const Tag = motionTags[as];

  // An explicit `direction` prop wins; otherwise follow the locale.
  const sign: 1 | -1 = direction ? (direction === "rtl" ? -1 : 1) : ambient.sign;
  const applied: 1 | -1 = reverse ? ((sign * -1) as 1 | -1) : sign;

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={slideIn(distance, applied, reduced)}
      transition={{ delay: reduced ? 0 : delay }}
    >
      {children}
    </Tag>
  );
}
