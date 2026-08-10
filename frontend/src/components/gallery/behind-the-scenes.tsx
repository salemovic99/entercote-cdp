"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { SectionEyebrow } from "@/components/layout/section";
import { BrandImage } from "@/components/ui/brand-image";
import { behindTheScenes } from "@/data/experiences";
import { useDirection } from "@/hooks/useDirection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

/** Varied frame sizes, so the rail never reads as a uniform filmstrip. */
const frameSizes = [
  "w-[68vw] sm:w-[30rem] aspect-3/4",
  "w-[78vw] sm:w-[38rem] aspect-4/3",
  "w-[62vw] sm:w-[26rem] aspect-3/4",
  "w-[80vw] sm:w-[40rem] aspect-16/10",
  "w-[86vw] sm:w-[46rem] aspect-16/9",
  "w-[64vw] sm:w-[28rem] aspect-3/4",
] as const;

/**
 * Behind the scenes.
 *
 * Desktop: the rail is driven by vertical scroll — the section pins and the
 * frames translate horizontally, in the reading direction, so Arabic travels
 * right-to-left. Mobile: a native scroll-snap rail, which gives real momentum
 * and swipe physics for free rather than reimplementing them in JS.
 *
 * Under reduced motion the desktop pin is dropped and both breakpoints use the
 * plain snap rail.
 */
export function BehindTheScenes({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reduced = useReducedMotion();

  return (
    <section aria-labelledby="bts-heading" className="bg-black py-24 text-white sm:py-32">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
        <SectionEyebrow index="06">{dict.behindTheScenes.eyebrow}</SectionEyebrow>
        <h2 id="bts-heading" className="u-display mt-6 text-[clamp(2.25rem,5.5vw,4.5rem)]">
          {dict.behindTheScenes.title}
        </h2>
      </div>

      {reduced ? (
        <SnapRail locale={locale} dict={dict} className="mt-14" />
      ) : (
        <>
          <ScrollRail locale={locale} dict={dict} />
          <SnapRail locale={locale} dict={dict} className="mt-14 lg:hidden" />
        </>
      )}
    </section>
  );
}

/** Desktop: horizontal travel driven by the page's vertical scroll. */
function ScrollRail({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const { sign } = useDirection();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // -70% of the track width, signed so the rail moves toward the reading end.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `${-70 * sign}%`]);

  return (
    <div ref={ref} className="relative hidden h-[300vh] lg:block">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div className="flex w-max items-center gap-6 px-8" style={{ x }}>
          {behindTheScenes.map((frame, index) => (
            <Frame
              key={frame.id}
              index={index}
              image={frame.image}
              label={dict.behindTheScenes.frames[index].label}
              locale={locale}
              className={frameSizes[index]}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** Mobile and reduced-motion: native scroll-snap, real swipe physics. */
function SnapRail({
  locale,
  dict,
  className,
}: {
  locale: Locale;
  dict: Dictionary;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <ul
        className={cn(
          "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8",
          // Keyboard users can reach the rail and arrow through it.
          "focus-visible:outline-2 focus-visible:outline-gold",
        )}
        tabIndex={0}
        aria-label={dict.behindTheScenes.title}
      >
        {behindTheScenes.map((frame, index) => (
          <li key={frame.id} className={cn("shrink-0 snap-start", frameSizes[index])}>
            <Frame
              index={index}
              image={frame.image}
              label={dict.behindTheScenes.frames[index].label}
              locale={locale}
              className="h-full w-full"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Frame({
  index,
  image,
  label,
  locale,
  className,
}: {
  index: number;
  image: (typeof behindTheScenes)[number]["image"];
  label: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <figure className={cn("group relative shrink-0 border border-gold/30", className)}>
      <BrandImage
        imageKey={image}
        locale={locale}
        sizes="(min-width: 1024px) 40vw, 80vw"
        className="h-full w-full"
        imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),transparent)] p-5">
        <span className="u-meta u-numeral text-gold">{String(index + 1).padStart(2, "0")}</span>
        <span className="u-meta text-white">{label}</span>
      </figcaption>
    </figure>
  );
}
