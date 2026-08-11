import Link from "next/link";

import { ImageReveal, SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref, sectionId } from "@/i18n/routing";

/**
 * The hero.
 *
 * A bento grid rendered in the brutalist material: modular cells of varied
 * span, but zero radius, 3px pure-black rules and a hard un-blurred offset
 * shadow. Bento supplies the structure — asymmetric tiling, size as hierarchy,
 * each cell a self-contained unit — and nothing of its usual decoration.
 *
 * Seven cells tile a 4×4 exactly (6+4+1+1+2+1+1 = 16). Placement is left to
 * the grid's own auto-flow: in DOM order the spans below land the photograph
 * top-start, the headline beside it, and the two actions along the bottom end.
 * No cell needs an explicit start line, which is what keeps the re-flow to
 * 2 and 1 columns free of `order-*` juggling.
 *
 * Server component. `ImageReveal` and `SectionReveal` are the only client
 * boundaries, as they already are everywhere else on the page.
 */

/** Every cell carries the same two rules; the grid clips the trailing ones. */
const CELL = "border-b-3 border-e-3 border-ink";

/**
 * Colour inversion rather than tinting, per the brand rule — and the inversion
 * is contrast-preserving in both directions, which is what makes it safe:
 * gold/black is 8.08:1 read either way, white/green 8.26:1.
 */
const INVERT =
  "transition-colors duration-150 ease-[cubic-bezier(0.22,0.61,0.36,1)] " +
  "active:translate-x-[3px] active:translate-y-[3px] rtl:active:-translate-x-[3px]";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id={sectionId("home")}
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-9.5rem)] items-center bg-paper"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="u-box u-block overflow-hidden">
          {/* The negative margins push the last column's and last row's rules
              past the clip, so every cell can carry both borders and nothing
              doubles to 6px. Same idiom as `pillars.tsx`. */}
          <div
            className={
              "-mb-[3px] -me-[3px] grid gap-0 sm:grid-cols-2 " +
              "lg:grid-cols-4 lg:grid-rows-[repeat(4,minmax(0,1fr))] lg:min-h-[38rem]"
            }
          >
            {/* A — the cut. Revealed by a clip wipe rather than a fade: an
                element at opacity 0 is disqualified as an LCP candidate, and
                this is the page's LCP element. */}
            <ImageReveal
              className={`${CELL} min-h-[18rem] sm:col-span-2 lg:row-span-3 lg:min-h-0`}
            >
              <BrandImage
                imageKey="heroFormula"
                locale={locale}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full min-h-[18rem] w-full lg:min-h-0"
                imageClassName="object-cover object-center"
              />
            </ImageReveal>

            {/* B — the title card. Black fill, which is what lets the display
                headline keep the site's Satin Gold at 8.08:1 instead of the
                2.60:1 it measures on the white page ground. */}
            <SectionReveal
              className={`${CELL} flex flex-col justify-center bg-ink p-6 sm:col-span-2 sm:p-8 lg:row-span-2 lg:p-10`}
              delay={0.06}
            >
              <h1
                id="hero-heading"
                className="u-display text-[clamp(1.75rem,3.4vw,3.25rem)]"
              >
                <span className="block text-gold">{dict.brand.shortName}</span>
                {/* White, not green: green on black is 2.54:1 and the palette
                    table marks that pair as never. */}
                <span className="mt-2 block text-paper">{dict.hero.titleLine1}</span>
                <span className="block text-paper">{dict.hero.titleLine2}</span>
              </h1>
            </SectionReveal>

            {/* C — the one dated claim, set as an engineered numeral. Latin
                digits in both locales via `.u-numeral`, matching how the story
                section already renders it. */}
            <SectionReveal
              className={`${CELL} flex flex-col justify-end p-6 sm:p-8`}
              delay={0.12}
            >
              <p className="u-meta text-green">{dict.brand.origin}</p>
              <p className="u-display u-numeral mt-2 text-[clamp(2.25rem,3.6vw,3.5rem)] text-ink">
                1930
              </p>
            </SectionReveal>

            {/* D — the tagline, back in the hero. It has been carrying the SEO
                description alone since the panel was dropped. */}
            <SectionReveal
              className={`${CELL} flex items-center bg-green p-6 sm:p-8`}
              delay={0.18}
            >
              <p className="text-sm leading-relaxed text-paper sm:text-base">
                {dict.hero.tagline}
              </p>
            </SectionReveal>

            {/* G — the heritage line. */}
            <SectionReveal
              className={`${CELL} flex items-center p-6 sm:col-span-2 sm:p-8`}
              delay={0.24}
            >
              <p className="u-meta text-ink">{dict.hero.eyebrow}</p>
            </SectionReveal>

            {/* E — the one primary action. The whole tile is the target, which
                is the bento reading and puts the hit area far past 44×44. */}
            <SectionReveal className={CELL} delay={0.3}>
              <Link
                href={sectionHref(locale, "reservations")}
                className={`${INVERT} flex h-full items-center bg-gold p-6 text-ink hover:bg-ink hover:text-gold focus-visible:bg-ink focus-visible:text-gold focus-visible:outline-gold sm:p-8`}
              >
                <span className="u-headline text-lg sm:text-xl">{dict.hero.reserveTable}</span>
              </Link>
            </SectionReveal>

            {/* F — the secondary action. */}
            <SectionReveal className={CELL} delay={0.36}>
              <Link
                href={sectionHref(locale, "story")}
                className={`${INVERT} flex h-full items-center bg-paper p-6 text-ink hover:bg-green hover:text-paper focus-visible:bg-green focus-visible:text-paper focus-visible:outline-ink sm:p-8`}
              >
                <span className="u-headline text-lg sm:text-xl">{dict.story.readStory}</span>
              </Link>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
