import Link from "next/link";

import { SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref, sectionId } from "@/i18n/routing";

/**
 * The hero.
 *
 * A full-bleed extreme macro of the entrecôte — the cut itself, grill marks
 * filling the frame — with the title card set directly over it. No panel: the
 * photograph carries the composition, and the type sits in it rather than on a
 * card floating above it.
 *
 * Server component. `SectionReveal` is the only client boundary, and it is the
 * same entrance every other section on the page uses.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id={sectionId("home")}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-9.5rem)] items-center overflow-hidden bg-ink"
    >
      <BrandImage
        imageKey="heroCut"
        locale={locale}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
        imageClassName="object-cover object-center"
      />

      {/* Measured against this crop rather than guessed. The flat scrim carries
          the worst case — white at 8.4:1, gold at 3.26:1, which clears the 3:1
          large-text threshold but not the 4.5:1 body one. That is why the
          eyebrow below is white and gold is spent only on the wordmark. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/65" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80"
      />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-24 sm:px-6">
        <SectionReveal className="mx-auto max-w-4xl text-center">
          <p className="u-meta text-paper">{dict.hero.eyebrow}</p>

          {/* Sized well below the old hero's 9vw: "The perfect moment." is
              twice the length of "of steak.", and the Arabic display face sets
              ~40% taller again at the same size. */}
          <h1 id="hero-heading" className="u-display mt-7 text-[clamp(2.25rem,6.5vw,5.5rem)]">
            <span className="block text-gold">{dict.brand.shortName}</span>
            <span className="mt-2 block text-paper">{dict.hero.titleLine1}</span>
            <span className="block text-paper">{dict.hero.titleLine2}</span>
          </h1>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* The one primary action on the screen. Gold ground, black ink, 8.08:1. */}
            <Button asChild variant="accent" size="lg">
              <Link href={sectionHref(locale, "reservations")}>{dict.hero.reserveTable}</Link>
            </Button>

            {/* The variant that exists precisely for a black or green ground. */}
            <Button asChild variant="onDark" size="lg">
              <Link href={sectionHref(locale, "story")}>{dict.story.readStory}</Link>
            </Button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
