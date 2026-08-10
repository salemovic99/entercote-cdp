"use client";

import { motion } from "motion/react";

/**
 * Motion-wrapped tags, created once at module scope.
 *
 * Components must never be created during render — a new component type
 * remounts its subtree and discards animation state on every parent render.
 * Resolving `as` through this map is a plain property lookup, so the set of
 * usable tags is fixed and statically checkable.
 *
 * Add a tag here when a component genuinely needs it; the union below keeps
 * call sites honest.
 */
export const motionTags = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
  header: motion.header,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
} as const;

export type MotionTagName = keyof typeof motionTags;
