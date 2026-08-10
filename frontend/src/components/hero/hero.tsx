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
 * A full-bleed photograph with a hard-bordered white panel floating over it —
 * the reference's central device. The photograph is desaturated so the panel's
 * black rules and the single green word carry all the colour, which is what
 * makes the composition read as brutalist rather than as a stock hero.
 *
 * Server component; nothing here is interactive.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id={sectionId("home")}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-9.5rem)] items-center overflow-hidden bg-ink"
    >
      <BrandImage
        imageKey="heroSauce"
        locale={locale}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
        imageClassName="object-cover object-center grayscale contrast-[1.15]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/35" />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-24 sm:px-6">
        <SectionReveal className="mx-auto max-w-3xl">
          <div className="u-box u-block p-8 sm:p-12 lg:p-16">
            <p className="u-meta text-green">{dict.hero.eyebrow}</p>

            <h1 id="hero-heading" className="u-display mt-6 text-[clamp(2.75rem,9vw,6.5rem)]">
              <span className="block text-gold">{dict.hero.titleLine1}</span>
              {/* The single accented word — the reference's one flash of colour. */}
              <span className="block text-green">{dict.hero.titleLine2}</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {dict.hero.tagline}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              {/* Leads into the page. Pointed at the story now that there is
                  no menu section to explore. */}
              <Button asChild variant="solid" size="lg">
                <Link href={sectionHref(locale, "story")}>{dict.story.readStory}</Link>
              </Button>

              <Button asChild variant="outline" size="lg">
                <Link href={sectionHref(locale, "reservations")}>{dict.hero.reserveTable}</Link>
              </Button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
