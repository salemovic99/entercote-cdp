import { Section } from "@/components/layout/section";
import { ImageReveal, SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The signature.
 *
 * The same bento-in-brutalist-material treatment as the hero: modular cells of
 * varied span, zero radius, shared 3px rules and the hard offset shadow. Five
 * cells tile a 4×3 exactly (6+2+2+1+1 = 12), placed by the grid's own auto-flow
 * in DOM order, so the re-flow to 2 and 1 columns needs no reordering.
 *
 * The dish leads at 2×3 — the section is about one plate, so the plate gets the
 * largest cell and the copy arranges itself around it. That replaces the old
 * three-panel strip, where the dish was a designed placeholder box flanking a
 * text column.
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
          {/* A — the signature dish itself. Real photography now: the sauce
              being spooned over the cut. Revealed by a clip wipe rather than a
              fade, so it is never held at opacity 0. */}
          <ImageReveal className={`${CELL} sm:col-span-2 lg:row-span-3`}>
            <BrandImage
              imageKey="heroSauce"
              locale={locale}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full min-h-[20rem] w-full lg:min-h-0"
              imageClassName="object-cover object-center"
            />
          </ImageReveal>

          {/* B — the headline. Black fill, which is what lets the display line
              keep the site's Satin Gold at 8.08:1 rather than the 2.60:1 it
              measures on the white page ground. */}
          <SectionReveal
            className={`${CELL} flex flex-col justify-center bg-ink p-6 sm:col-span-2 sm:p-8 lg:p-10`}
            delay={0.06}
          >
            <span className="u-chip w-fit border-gold text-gold">{dict.signature.eyebrow}</span>

            <h2
              id="pillars-heading"
              className="u-display mt-5 text-[clamp(1.75rem,3.2vw,2.75rem)]"
            >
              <span className="block text-gold">{dict.signature.titleLine1}</span>
              {/* White, not the usual green accent: green on black is 2.54:1,
                  which the palette table marks as never-pair. */}
              <span className="block text-paper">{dict.signature.titleLine2}</span>
            </h2>
          </SectionReveal>

          {/* C — the intro. */}
          <SectionReveal
            className={`${CELL} flex items-center p-6 sm:col-span-2 sm:p-8 lg:p-10`}
            delay={0.12}
          >
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {dict.signature.intro}
            </p>
          </SectionReveal>

          {/* D — provenance. Brand-supplied: it is on the recipe card in the
              photography. */}
          <SectionReveal
            className={`${CELL} flex items-center bg-green p-6 sm:p-8`}
            delay={0.18}
          >
            <p className="u-meta text-paper">{dict.sauce.recipeNote}</p>
          </SectionReveal>

          {/* E — the room. */}
          <ImageReveal className={CELL} delay={0.24}>
            <BrandImage
              imageKey="diningSconces"
              locale={locale}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="h-full min-h-[14rem] w-full lg:min-h-0"
              imageClassName="object-cover object-center"
            />
          </ImageReveal>
        </div>
      </div>
    </Section>
  );
}
