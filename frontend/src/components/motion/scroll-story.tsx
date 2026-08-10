"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ScrollStoryRenderProps = {
  /** 0 → 1 across the whole pinned run. */
  progress: MotionValue<number>;
  /** Index of the stage currently in view. */
  activeIndex: number;
  total: number;
};

type ScrollStoryProps = {
  /** Number of stages. The section is pinned for one viewport per stage. */
  stages: number;
  children: (props: ScrollStoryRenderProps) => ReactNode;
  className?: string;
  stickyClassName?: string;
};

/**
 * Pinned cinematic scroll section.
 *
 * The outer element is `stages × 100vh` tall and the inner one sticks for the
 * whole run, so scrolling advances the composition in place rather than moving
 * it up the page. The render prop receives the raw progress value, letting each
 * stage drive `clip-path`, `scale` and `opacity` off the compositor.
 *
 * Under reduced motion the pinning is dropped and the stages render as a plain
 * vertical sequence — pinning is disorienting when motion has been turned down,
 * and it holds scroll captive for several viewports.
 */
export function ScrollStory({
  stages,
  children,
  className,
  stickyClassName,
}: ScrollStoryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Quantised to an integer stage, so React re-renders at most once per
  // boundary rather than on every scroll frame.
  const stageIndex = useTransform(scrollYProgress, (value) =>
    Math.min(stages - 1, Math.max(0, Math.floor(value * stages))),
  );

  const activeIndex = useMotionValueState(stageIndex);

  if (reduced) {
    return (
      <div ref={ref} className={cn(className)}>
        <div className={cn(stickyClassName)}>
          {children({ progress: scrollYProgress, activeIndex, total: stages })}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)} style={{ height: `${stages * 100}vh` }}>
      <div className={cn("sticky top-0 h-screen overflow-hidden", stickyClassName)}>
        {children({ progress: scrollYProgress, activeIndex, total: stages })}
      </div>
    </div>
  );
}

/**
 * Mirrors a motion value into React state, updating only when it changes.
 *
 * The initial value is read in the `useState` initialiser rather than synced
 * from the effect body — calling `setState` synchronously inside an effect
 * would cascade an extra render on every mount for a value that is already
 * known. From then on the subscription is the only thing that writes.
 */
function useMotionValueState(value: MotionValue<number>): number {
  const [state, setState] = useState(() => value.get());

  useEffect(() => value.on("change", setState), [value]);

  return state;
}
