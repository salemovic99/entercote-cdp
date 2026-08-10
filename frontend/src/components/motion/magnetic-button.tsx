"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useCallback, useRef, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  /** How far the element may be pulled from centre, in px. */
  strength?: number;
};

/**
 * Pulls its contents gently toward the pointer.
 *
 * Purely decorative, so it is disabled under reduced motion, and it binds only
 * pointer events with `pointerType === "mouse"` — on touch there is no hover
 * state to express and the transform would fight the tap.
 *
 * This is a wrapper, not a button. It renders a `<span>` and expects a real
 * `<button>` or `<a>` inside, so focus, keyboard activation and semantics are
 * never affected by the effect.
 */
export function MagneticButton({ children, className, strength = 12 }: MagneticButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      if (reduced || event.pointerType !== "mouse" || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      // Normalise to the element's own half-extents, then scale to `strength`,
      // so the pull feels the same on a wide CTA and a small icon button.
      x.set((offsetX / (rect.width / 2)) * strength);
      y.set((offsetY / (rect.height / 2)) * strength);
    },
    [reduced, strength, x, y],
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  if (reduced) {
    return <span className={cn("inline-flex", className)}>{children}</span>;
  }

  return (
    <motion.span
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </motion.span>
  );
}
