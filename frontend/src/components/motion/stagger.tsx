"use client";

import type { ReactNode } from "react";

import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fadeUp, slideIn, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motionTags, type MotionTagName } from "./motion-tag";

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: MotionTagName;
};

/**
 * Reveals its children in sequence. Children must be `<StaggerItem>` — the
 * container only orchestrates timing and holds no variants of its own.
 *
 * In RTL the stagger still runs in DOM order, which is the correct reading
 * order once the row itself has been reversed by the layout.
 */
export function StaggerContainer({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
}: StaggerContainerProps) {
  const reduced = useReducedMotion();
  const Tag = motionTags[as];

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(reduced ? 0.03 : stagger, delay)}
    >
      {children}
    </Tag>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  /** `up` lifts into place; `in` slides along the reading direction. */
  motionType?: "up" | "in";
  distance?: number;
  as?: MotionTagName;
};

export function StaggerItem({
  children,
  className,
  motionType = "up",
  distance = 24,
  as = "div",
}: StaggerItemProps) {
  const reduced = useReducedMotion();
  const { sign } = useDirection();
  const Tag = motionTags[as];

  const variants = motionType === "in" ? slideIn(distance, sign, reduced) : fadeUp(distance, reduced);

  return (
    <Tag className={cn(className)} variants={variants}>
      {children}
    </Tag>
  );
}
