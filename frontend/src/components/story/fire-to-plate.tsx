"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import { ScrollStory } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { ImageKey } from "@/data/images";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const stageImages: readonly ImageKey[] = ["fireCut", "fireFlame", "fireSauce", "firePlate"];

/**
 * Keeps a scroll-progress stop inside the only range scroll can actually
 * produce. See the note in `Stage` — an out-of-range stop is not a harmless
 * overshoot here, it is an invalid WAAPI keyframe offset.
 */
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * From fire to plate — the pinned cinematic scroll section.
 *
 * The section is pinned for four viewports. Each stage owns a slice of the
 * scroll range and crossfades in by animating `clip-path`, `scale` and
 * `opacity` only, so the whole sequence stays on the compositor.
 *
 * Under reduced motion `ScrollStory` drops the pin entirely and the stages
 * render as a plain vertical sequence — see the fallback below.
 */
export function FireToPlate({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reduced = useReducedMotion();
  const stages = dict.fireToPlate.stages;

  if (reduced) {
    return <FireToPlateStatic locale={locale} dict={dict} />;
  }

  return (
    <section aria-labelledby="fire-heading" className="bg-ink text-paper">
      {/* The pinned frame is decorative motion around content that is also
          announced statically below, so the heading lives outside the pin. */}
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-24 sm:px-8">
        <p className="flex items-center gap-4">
          <span className="u-meta u-numeral text-accent-soft">{"//"}</span>
          <span aria-hidden="true" className="h-px w-8 bg-accent-soft" />
          <span className="u-meta text-accent-soft">{dict.fireToPlate.eyebrow}</span>
        </p>
        <h2 id="fire-heading" className="u-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)]">
          {dict.fireToPlate.title}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/65">
          {dict.fireToPlate.intro}
        </p>
      </div>

      <ScrollStory stages={stages.length} className="mt-16">
        {({ progress, activeIndex, total }) => (
          <div className="relative h-full w-full">
            {stages.map((stage, index) => (
              <Stage
                key={stage.index}
                index={index}
                total={total}
                progress={progress}
                image={stageImages[index]}
                locale={locale}
                stage={stage}
              />
            ))}

            <ProgressRail
              progress={progress}
              current={stages[activeIndex]?.index ?? stages[0].index}
              total={total}
            />
          </div>
        )}
      </ScrollStory>

      {/*
        The animated stages are decorative duplicates driven by scroll position,
        so they are hidden from assistive technology. This is the accessible
        equivalent: the same four stages as real, readable content that does not
        depend on scrolling the pin.
      */}
      <ol className="sr-only">
        {stages.map((stage) => (
          <li key={stage.index}>
            <h3>
              {stage.index} {stage.title}
            </h3>
            <p>{stage.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Stage counter and progress rail.
 *
 * A component rather than an inline hook call: `useTransform` must not be
 * invoked from inside `ScrollStory`'s render prop, where it would register a
 * hook against the wrong component.
 */
function ProgressRail({
  progress,
  current,
  total,
}: {
  progress: MotionValue<number>;
  current: string;
  total: number;
}) {
  const width = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
      <div className="mx-auto flex w-full max-w-[1600px] items-center gap-5 px-5 pb-8 sm:px-8">
        <span className="u-meta u-numeral text-accent-soft">{current}</span>
        <span className="relative h-0.5 flex-1 bg-paper/25">
          <motion.span className="absolute inset-y-0 start-0 block bg-accent-soft" style={{ width }} />
        </span>
        <span className="u-meta u-numeral text-paper/50">{String(total).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

function Stage({
  index,
  total,
  progress,
  image,
  locale,
  stage,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  image: ImageKey;
  locale: Locale;
  stage: Dictionary["fireToPlate"]["stages"][number];
}) {
  const span = 1 / total;
  const start = index * span;
  const end = start + span;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  // Each stage fades and wipes through its own slice, overlapping slightly at
  // the boundaries so there is never an empty frame between stages.
  //
  // Every input range is clamped into [0, 1]. Motion compiles a scroll-linked
  // value into a native scroll-driven WAAPI animation, and the input range
  // becomes the keyframe offsets — which the browser rejects outright if any
  // offset falls outside [0, 1] or out of order. Scroll progress never leaves
  // [0, 1] anyway, so the out-of-range stops were unreachable as animation and
  // did nothing but throw. The first and last stages instead hold their edge
  // opacity, which is what the overshoot was reaching for.
  const opacity = useTransform(
    progress,
    [
      clamp01(start - span * 0.35),
      clamp01(start + span * 0.12),
      clamp01(end - span * 0.12),
      clamp01(end + span * 0.35),
    ],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0],
  );

  const scale = useTransform(
    progress,
    [clamp01(start - span), clamp01(end + span)],
    [1.14, 1],
  );

  const clip = useTransform(
    progress,
    [clamp01(start - span * 0.35), clamp01(start + span * 0.15)],
    ["inset(18% 0% 18% 0%)", "inset(0% 0% 0% 0%)"],
  );

  const textY = useTransform(
    progress,
    [clamp01(start - span * 0.3), clamp01(start + span * 0.2)],
    [48, 0],
  );

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity }}
      // Only the active stage should be reachable / announced.
      aria-hidden={true}
    >
      <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
        <motion.div className="h-full w-full" style={{ scale }}>
          <BrandImage
            imageKey={image}
            locale={locale}
            sizes="100vw"
            className="h-full w-full"
            imageClassName="object-cover grayscale"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.15)_100%)]"
      />

      <div className="absolute inset-0 flex items-end">
        <motion.div
          className="mx-auto w-full max-w-[1600px] px-5 pb-24 sm:px-8 sm:pb-28"
          style={{ y: textY }}
        >
          <span className="u-meta u-numeral text-accent-soft">{stage.index}</span>
          <h3 className="u-display mt-4 text-[clamp(2.25rem,7vw,5.5rem)] text-paper">
            {stage.title}
          </h3>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/75 sm:text-base">
            {stage.body}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Reduced-motion and screen-reader path: the same four stages as a plain
 * sequence, with no pinning and no scroll-driven transforms.
 */
function FireToPlateStatic({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="fire-heading" className="bg-ink py-16 text-paper sm:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
        <p className="flex items-center gap-4">
          <span className="u-meta u-numeral text-accent-soft">{"//"}</span>
          <span aria-hidden="true" className="h-px w-8 bg-accent-soft" />
          <span className="u-meta text-accent-soft">{dict.fireToPlate.eyebrow}</span>
        </p>
        <h2 id="fire-heading" className="u-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)]">
          {dict.fireToPlate.title}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/65">
          {dict.fireToPlate.intro}
        </p>

        <ol className="mt-16 grid gap-0 sm:grid-cols-2">
          {dict.fireToPlate.stages.map((stage, index) => (
            <li
              key={stage.index}
              className={cn(
                "border-b-3 border-paper/30 py-10",
                "sm:odd:border-e-3 sm:odd:pe-10 sm:even:ps-10",
              )}
            >
              <div className="aspect-16/10">
                <BrandImage
                  imageKey={stageImages[index]}
                  locale={locale}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-full w-full"
                  imageClassName="object-cover grayscale"
                />
              </div>
              <span className="u-meta u-numeral mt-6 block text-accent-soft">{stage.index}</span>
              <h3 className="u-display mt-3 text-3xl text-paper">{stage.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
