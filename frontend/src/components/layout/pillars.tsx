import { Section } from "@/components/layout/section";
import { ImageReveal, SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The room.
 *
 * The same bento-in-brutalist-material treatment as the hero: modular cells of
 * varied span, zero radius, shared 3px rules and the hard offset shadow. Two
 * tall portraits of the dining room flank a stack of copy — the photographs are
 * portrait, so they get the narrow full-height cells rather than being cropped
 * into landscape ones.
 *
 * Placement is explicit from `lg` up rather than left to auto-flow: a cell that
 * spans three rows in the last column cannot be reached by the row-major cursor
 * once earlier cells have advanced past row 1. Below `lg` the spans drop away
 * and the DOM order — headline, intro, heritage, then the two photographs — is
 * itself the correct reading order, so nothing needs reordering.
 */

/** Every cell carries the same two rules; the grid clips the trailing ones. */
const CELL = "border-b-3 border-e-3 border-ink";

export function Pillars({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section className="py-16 sm:py-24" labelledBy="pillars-heading">
      <div className="u-box u-block overflow-hidden">
        {/* Negative margins push the last column's and last row's rules past
            the clip, so every cell can carry both and nothing doubles to 6px. */}
        <div
          className={
            "-mb-[3px] -me-[3px] grid gap-0 sm:grid-cols-2 " +
            "lg:min-h-[34rem] lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(0,1fr))]"
          }
        >
          {/* Headline. Black fill, which is what lets the display line keep the
              site's Satin Gold at 8.08:1 rather than the 2.60:1 it measures on
              the white page ground. */}
          <SectionReveal
            className={`${CELL} flex flex-col justify-center bg-ink p-6 sm:col-span-2 sm:p-8 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:p-10`}
            delay={0.06}
          >
            <span className="u-chip w-fit border-gold text-gold">{dict.social.eyebrow}</span>

            <h2
              id="pillars-heading"
              className="u-display mt-5 text-[clamp(1.75rem,3.2vw,2.75rem)] text-gold"
            >
              {dict.social.title}
            </h2>
          </SectionReveal>

          {/* The line under it. */}
          <SectionReveal
            className={`${CELL} flex items-center p-6 sm:col-span-2 sm:p-8 lg:col-start-2 lg:col-span-2 lg:row-start-2 lg:p-10`}
            delay={0.12}
          >
            <p className="text-sm leading-relaxed text-muted sm:text-base">{dict.social.intro}</p>
          </SectionReveal>

          {/* Heritage. */}
          <SectionReveal
            className={`${CELL} flex items-center bg-green p-6 sm:col-span-2 sm:p-8 lg:col-start-2 lg:col-span-2 lg:row-start-3`}
            delay={0.18}
          >
            <p className="u-meta text-paper">
              {dict.brand.heritage} {"·"} {dict.brand.origin}
            </p>
          </SectionReveal>

          {/* The mural. Revealed by a clip wipe rather than a fade, so it is
              never held at opacity 0. */}
          <ImageReveal className={`${CELL} lg:col-start-1 lg:row-start-1 lg:row-span-3`}>
            <BrandImage
              imageKey="roomMural"
              locale={locale}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="h-full min-h-[20rem] w-full lg:min-h-0"
              imageClassName="object-cover object-center"
            />
          </ImageReveal>

          {/* The sconces. */}
          <ImageReveal
            className={`${CELL} lg:col-start-4 lg:row-start-1 lg:row-span-3`}
            delay={0.24}
          >
            <BrandImage
              imageKey="roomSconces"
              locale={locale}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="h-full min-h-[20rem] w-full lg:min-h-0"
              imageClassName="object-cover object-center"
            />
          </ImageReveal>
        </div>
      </div>
    </Section>
  );
}
