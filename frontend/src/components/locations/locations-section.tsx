import { Section } from "@/components/layout/section";
import { SectionReveal } from "@/components/motion";
import { locations } from "@/data/locations";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

import { BranchGrid } from "./branch-grid";

/**
 * The branches.
 *
 * Four real branches, supplied by the brand. Names, opening years, cities and
 * descriptions are real; addresses, phone numbers and opening hours are not
 * yet available and render as bracketed placeholders.
 *
 * The panels are a 2×2 tiled grid from `lg` up and a swipeable rail below —
 * four tall panels stacked is a lot of scrolling on a phone. Both layouts are
 * rendered by the same client component so the branch markup exists once.
 */
export function LocationsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("locations")} className="pb-16 sm:pb-24" labelledBy="locations-heading">
      <SectionReveal>
        <div className="u-box u-block">
          <div className="border-b-3 border-ink p-8 sm:p-12">
            <p className="u-meta text-accent">{dict.locations.eyebrow}</p>
            <h2
              id="locations-heading"
              className="u-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)] text-ink"
            >
              {dict.locations.title}{" "}
              <span className="text-accent">{dict.locations.titleHighlight}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {dict.locations.intro}
            </p>
          </div>

          <BranchGrid branches={locations} locale={locale} dict={dict} />
        </div>
      </SectionReveal>
    </Section>
  );
}
