"use client";

import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import { useDirection } from "@/hooks/useDirection";
import { cn } from "@/lib/utils";

type AnimatedArrowProps = {
  className?: string;
  /** `right` for inline links, `up-right` for outbound and card affordances. */
  variant?: "right" | "up-right";
  size?: number;
};

/**
 * Directional arrow that points the way the language reads.
 *
 * English renders `DISCOVER →`; Arabic renders `← اكتشف`. The glyph is
 * mirrored with a scale rather than swapped for a different icon, so stroke
 * weight and optical alignment stay identical in both directions.
 *
 * Mirror and travel are both Tailwind utilities so they compose into a single
 * transform — an inline `transform` style would silently override the hover
 * translate instead of combining with it. The animation is CSS-driven off the
 * parent's `group-hover`, so it costs no JavaScript and is already covered by
 * the reduced-motion backstop in `globals.css`.
 */
export function AnimatedArrow({ className, variant = "right", size = 18 }: AnimatedArrowProps) {
  const { isRtl } = useDirection();
  const Icon: LucideIcon = variant === "up-right" ? ArrowUpRight : ArrowRight;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        "transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        // Mirror the glyph so the arrowhead faces the end of the line.
        isRtl && "-scale-x-100",
        variant === "right"
          ? // Travel toward the reading end. The mirrored glyph in RTL needs
            // the opposite sign to move toward the start edge on screen.
            isRtl
            ? "group-hover:-translate-x-1.5 group-focus-visible:-translate-x-1.5"
            : "group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
          : "group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5",
        className,
      )}
    >
      <Icon size={size} strokeWidth={1.5} />
    </span>
  );
}
