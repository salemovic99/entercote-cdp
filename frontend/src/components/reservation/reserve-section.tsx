import { Section, SectionBar } from "@/components/layout/section";
import { SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import { locations } from "@/data/locations";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

/**
 * Reserve.
 *
 * The reference's split panel: a black-barred DETAILS column beside a
 * bordeaux-barred SUMMARY column, closing on a full-width interior plate.
 *
 * The booking flow itself is not wired up — there is no backend and no real
 * availability data — so this presents the structure and the contact route
 * without pretending to take a booking. The summary column shows placeholder
 * tokens rather than invented times or capacity figures.
 */
export function ReserveSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("reservations")} className="pb-16 sm:pb-24" labelledBy="reserve-heading">
      <SectionReveal>
        <div className="u-box u-block">
          <div className="border-b-3 border-ink p-8 sm:p-12">
            <h2 id="reserve-heading" className="u-display text-[clamp(2.25rem,7vw,5rem)] text-ink">
              {dict.finalCta.titleLine1} <span className="text-accent">{dict.finalCta.titleLine2}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {dict.finalCta.body}
            </p>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1.35fr_1fr]">
            {/* Details column. */}
            <div className="border-b-3 border-ink lg:border-e-3 lg:border-b-0">
              <SectionBar index="01">{dict.locations.eyebrow}</SectionBar>

              <ul className="grid gap-0 sm:grid-cols-2">
                {locations.map((location) => (
                  <li
                    key={location.id}
                    // The second column carries the shared vertical rule, so
                    // the divider never doubles regardless of how many
                    // branches there are. `border-s` follows the reading
                    // direction, so it stays between the columns in Arabic.
                    className="border-b-3 border-ink p-6 sm:even:border-s-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="u-headline text-lg text-ink">{location.name[locale]}</h3>
                      <span className="u-meta u-numeral shrink-0 text-accent">{location.year}</span>
                    </div>
                    <p className="u-meta-sm mt-2 text-muted">{location.city[locale]}</p>
                    <p className="u-meta-sm mt-1 text-muted">{location.address[locale]}</p>
                    <p className="u-meta-sm mt-1 text-muted">{location.hours[locale]}</p>
                  </li>
                ))}
              </ul>

              <div className="p-6 sm:p-8">
                <p className="u-meta text-ink">{dict.nav.reservations}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {dict.locations.intro}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {/* Placeholder until a real phone number and booking
                      endpoint exist — see the content rule in `data/`. */}
                  <span className="u-chip text-ink">{dict.placeholder.phone}</span>
                  <span className="u-chip text-ink">{dict.placeholder.hours}</span>
                </div>
              </div>
            </div>

            {/* Summary column. */}
            <div className="flex flex-col">
              <SectionBar index="02" accent>
                {dict.finalCta.eyebrow}
              </SectionBar>

              <dl className="p-6 sm:p-8">
                <SummaryRow label={dict.locations.address} value={dict.placeholder.city} />
                <SummaryRow label={dict.locations.hours} value={dict.placeholder.hours} />
                <SummaryRow label={dict.locations.phone} value={dict.placeholder.phone} />
              </dl>

              <div className="mt-auto p-6 sm:p-8">
                <Button asChild variant="solid" size="lg" className="w-full">
                  <a href={`#${sectionId("locations")}`}>{dict.finalCta.cta}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="mt-6">
        <div className="u-box overflow-hidden">
          <BrandImage
            imageKey="diningMural"
            locale={locale}
            sizes="100vw"
            className="aspect-16/9 w-full sm:aspect-21/9"
            imageClassName="object-cover grayscale contrast-[1.1]"
          />
        </div>
      </SectionReveal>
    </Section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="u-meta-sm shrink-0 text-muted">{label}</dt>
      {/* Dotted leader, as in the reference's summary column. */}
      <span aria-hidden="true" className="u-leader mb-1 min-w-6 flex-1" />
      <dd className="u-meta shrink-0 text-ink">{value}</dd>
    </div>
  );
}
