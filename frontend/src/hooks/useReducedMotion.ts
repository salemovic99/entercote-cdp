"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

/**
 * Wraps Motion's reduced-motion hook and normalizes `null` (unknown, during
 * the first server-consistent render) to `false`, so callers can branch on a
 * plain boolean.
 *
 * When true, callers must disable parallax, the page curtain and cursor
 * effects, and shorten essential UI transitions rather than removing them —
 * a control that never confirms it was pressed is worse than one that moves.
 */
export function useReducedMotion(): boolean {
  return useMotionReducedMotion() ?? false;
}
