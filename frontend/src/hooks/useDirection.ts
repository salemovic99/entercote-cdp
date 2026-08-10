"use client";

import { useLocaleContext } from "@/components/layout/locale-provider";
import type { Direction } from "@/i18n/config";

/**
 * Direction-aware motion primitives.
 *
 * `sign` is the important one: every horizontal offset in the site is written
 * as `x: 64 * sign`, so English slides left-to-right and Arabic slides
 * right-to-left from the same variant definition. Nothing is mirrored with a
 * CSS transform hack, and no animation hard-codes a direction.
 */
export function useDirection(): {
  direction: Direction;
  sign: 1 | -1;
  isRtl: boolean;
  /** Applies the direction sign to a horizontal offset. */
  x: (offset: number) => number;
} {
  const { direction, sign, isRtl } = useLocaleContext();

  return {
    direction,
    sign,
    isRtl,
    x: (offset: number) => offset * sign,
  };
}
