"use client";

import { MotionConfig, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cutCopyVariants, cutHalfVariants, cutKerfVariants, cutTimeline, easeBrand, type CutPhase } from "@/lib/motion";
import { cn } from "@/lib/utils";

import { KnifeBlade } from "./knife-blade";

type KnifeCutProps = {
  children: ReactNode;
  className?: string;
  /** Omit for no skip control. */
  skipLabel?: string;
};

/**
 * The knife-cut device.
 *
 * A Brunswick Green screen covers the viewport; a gold line draws down the
 * centre, widens into a blade, descends, and the screen splits along the cut
 * to reveal what was behind it. The children then settle in on the same clock.
 *
 * Three structural decisions hold this together:
 *
 *  1. The overlay is `position: fixed`, so it covers the fixed header stack
 *     rather than being trapped in the hero box. That only works while no
 *     ancestor writes a `transform` — a transformed ancestor becomes the
 *     containing block for fixed descendants. This is why the hero no longer
 *     wraps its content in `<SectionReveal>`.
 *  2. The phase is published as a Motion variant rather than through context
 *     or a render prop. `children` therefore stays a plain `ReactNode` and can
 *     cross the RSC boundary — a render prop would be a function, which cannot,
 *     and would drag the hero's image and links into the client bundle.
 *  3. Nothing here is a CSS animation or transition. The reduced-motion
 *     backstop in `globals.css` flattens those to 0.01ms while Motion's
 *     rAF-driven values sail straight past it, which would leave a
 *     half-animated hybrid. Everything animated here goes through Motion.
 */
export function KnifeCut({ children, className, skipLabel }: KnifeCutProps) {
  const reduced = useReducedMotion();
  const [requested, setRequested] = useState<CutPhase>("cut");
  const [overlayMounted, setOverlayMounted] = useState(true);

  // Derived, not synced through an effect. A reduced-motion visitor is at rest
  // on the very first render rather than one cascading render later — and if
  // the OS setting is toggled mid-run, the cut gets out of the way at once.
  //
  // The hook still normalises `null` to `false` during the server render, so
  // the CSS rule in globals.css is what covers first paint. This is the
  // client half of the same guard.
  const phase: CutPhase = reduced ? "rest" : requested;
  const instant = reduced;

  // Anything the user does ends the intro. Not `scroll`: that fires from
  // smooth-scroll anchor restoration and from the browser restoring position
  // on a back-navigation, which would cancel the run spuriously.
  useEffect(() => {
    if (phase !== "cut") return;

    const end = () => setRequested("rest");
    const options = { passive: true, once: true } as const;
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;

    for (const event of events) window.addEventListener(event, end, options);
    const timer = window.setTimeout(end, cutTimeline.end * 1000);

    return () => {
      for (const event of events) window.removeEventListener(event, end);
      window.clearTimeout(timer);
    };
  }, [phase]);

  // Held through the settle so a skip eases out rather than snapping, then
  // dropped so the two full-viewport layers stop costing anything.
  useEffect(() => {
    if (phase !== "rest") return;
    const timer = window.setTimeout(() => setOverlayMounted(false), 320);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const showSkip = Boolean(skipLabel) && overlayMounted && phase === "cut" && !reduced;

  return (
    <MotionConfig transition={instant ? { duration: 0 } : { duration: 0.22, ease: easeBrand }}>
      {overlayMounted && (
        <div data-cut-overlay aria-hidden="true" className="fixed inset-0 z-[55] overflow-hidden">
          {/* The halves overhang their edges by well over the arc the hinge
              swings through, so rotating them never uncovers a corner. The
              overhang is clipped by the overlay above. */}
          <motion.div
            className="absolute -bottom-[20%] -left-[25%] -top-[20%] right-[calc(50%-1px)] bg-green"
            style={{ transformOrigin: "100% 100%" }}
            initial="sealed"
            animate={phase}
            variants={cutHalfVariants(-1)}
          />
          <motion.div
            className="absolute -bottom-[20%] -right-[25%] -top-[20%] left-[calc(50%-1px)] bg-green"
            style={{ transformOrigin: "0% 100%" }}
            initial="sealed"
            animate={phase}
            variants={cutHalfVariants(1)}
          />

          {/* The halves overlap by 2px on the centreline: once Motion promotes
              them to compositor layers their bounds snap to device pixels
              independently, and on a fractional viewport width two exactly
              abutting layers leave a hairline of the image showing through. */}
          <motion.span
            className="absolute inset-y-0 left-1/2 -ml-px w-[2px] origin-top bg-gold"
            initial="sealed"
            animate={phase}
            variants={cutKerfVariants()}
          />

          <motion.div
            className="absolute inset-0"
            initial="sealed"
            animate={phase}
            variants={{ sealed: {}, cut: {}, rest: {} }}
          >
            <KnifeBlade />
          </motion.div>
        </div>
      )}

      {/* A sibling of the overlay, never a child: anything inside an
          aria-hidden subtree is invisible to assistive tech, which would put
          the escape route out of reach of the people most likely to want it. */}
      {showSkip && (
        <button
          type="button"
          onClick={() => setRequested("rest")}
          className={cn(
            "u-meta fixed bottom-6 end-6 z-[56] inline-flex min-h-11 items-center justify-center",
            "border-3 border-paper bg-green px-5 text-paper",
            "hover:bg-paper hover:text-green focus-visible:bg-paper focus-visible:text-green",
          )}
        >
          {skipLabel}
        </button>
      )}

      <motion.div
        className={cn(className)}
        initial="sealed"
        animate={phase}
        variants={cutCopyVariants()}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
