import Link from "next/link";

import { AnimatedArrow, MagneticButton, TextReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";

import { HeroScrollCue } from "./hero-scroll-cue";

/**
 * The hero.
 *
 * A full-bleed photograph of the sauce being poured, held under a green scrim
 * that darkens toward the reading start so the type has a ground without the
 * food being tinted green — the brand rule is that the photography keeps its
 * own colour. The scrim is a two-stop overlay rather than a filter on the
 * image, so the frites and the sauce stay appetising.
 *
 * Server component. Only the scroll cue is interactive.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-black">
      <BrandImage
        imageKey="heroSauce"
        locale={locale}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
        imageClassName="object-cover object-center"
      />

      {/* Scrim. Anchored to the inline-start edge so the type side is the dark
          side in both reading directions. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,89,79,0.92)_0%,rgba(0,89,79,0.62)_38%,rgba(0,0,0,0.28)_72%,rgba(0,0,0,0.35)_100%)] rtl:bg-[linear-gradient(to_left,rgba(0,89,79,0.92)_0%,rgba(0,89,79,0.62)_38%,rgba(0,0,0,0.28)_72%,rgba(0,0,0,0.35)_100%)]"
      />
      {/* Foot shadow, so the ticker below reads as a cut rather than a seam. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent)]"
      />

      <div className="mx-auto w-full max-w-[1600px] px-5 pb-20 pt-36 sm:px-8 sm:pb-28">
        <div className="max-w-3xl">
          <p className="u-eyebrow flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-gold" />
            {dict.hero.eyebrow}
          </p>

          <TextReveal
            as="h1"
            lines={[dict.hero.titleLine1, dict.hero.titleLine2]}
            className="u-display mt-7 text-white"
            lineClassName="text-[clamp(3.25rem,11vw,9rem)]"
            delay={0.12}
          />

          <p className="mt-8 max-w-lg text-base text-gold-200 sm:text-lg">{dict.hero.tagline}</p>

          <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <Link href={routeHref(locale, "menu")}>
                  {dict.hero.exploreMenu}
                  <AnimatedArrow />
                </Link>
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button asChild variant="onDark" size="lg">
                <Link href={routeHref(locale, "reservations")}>
                  {dict.hero.reserveTable}
                  <AnimatedArrow />
                </Link>
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>

      <HeroScrollCue label={dict.hero.scroll} />
    </section>
  );
}
