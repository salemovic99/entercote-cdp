import { Clock, MapPin, Navigation, Phone } from "lucide-react";

import { Section, SectionBar } from "@/components/layout/section";
import { SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import { locations, type Location } from "@/data/locations";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

/**
 * Locations.
 *
 * Bordered panels with a mono detail table and a black operational-hours
 * block, following the reference. Every operational field is a placeholder
 * token until real data lands, so the map and directions affordances render
 * only when a location actually has a URL — a dead link is worse than an
 * absent one.
 */
export function LocationsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("locations")} className="pb-16 sm:pb-24" labelledBy="locations-heading">
      <SectionReveal>
        <div className="u-box u-block">
          <SectionBar id="locations-heading" index="//" accent>
            {dict.locations.eyebrow}
          </SectionBar>
          <p className="u-meta-sm border-b-3 border-ink px-5 py-4 text-muted">
            {dict.locations.intro}
          </p>
        </div>
      </SectionReveal>

      <div className="u-box mt-6 overflow-hidden">
        <StaggerContainer className="-me-[3px] -mb-[3px] grid gap-0 lg:grid-cols-2" stagger={0.08}>
          {locations.map((location, index) => (
            <StaggerItem key={location.id} className="border-b-3 border-e-3 border-ink">
              <LocationPanel location={location} index={index} locale={locale} dict={dict} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Map plate. A slot until a real embed is wired in. */}
      <SectionReveal className="mt-6">
        <div className="u-box overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b-3 border-ink px-5 py-3">
            <span className="u-meta text-ink">{dict.locations.mapLabel}</span>
            <span className="u-chip text-muted">{dict.placeholder.address}</span>
          </div>
          <BrandImage
            imageKey="locationMap"
            locale={locale}
            sizes="100vw"
            className="aspect-21/9 w-full"
            imageClassName="object-cover grayscale"
          />
        </div>
      </SectionReveal>
    </Section>
  );
}

function LocationPanel({
  location,
  index,
  locale,
  dict,
}: {
  location: Location;
  index: number;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <article className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4 p-6 sm:p-7">
        <div>
          <span className="u-meta u-numeral text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="u-headline mt-2 text-2xl text-ink sm:text-3xl">
            {location.name[locale]}
          </h3>
        </div>
        <span className="u-chip shrink-0 text-ink">{location.city[locale]}</span>
      </div>

      <dl className="border-t-3 border-ink">
        <DetailRow icon={MapPin} label={dict.locations.address} value={location.address[locale]} />
        <DetailRow icon={Clock} label={dict.locations.hours} value={location.hours[locale]} />
        <DetailRow icon={Phone} label={dict.locations.phone} value={location.phone[locale]} last />
      </dl>

      <div className="mt-auto flex flex-wrap gap-3 border-t-3 border-ink p-6 sm:p-7">
        <Button asChild variant="accent" size="sm">
          <a href={`#${sectionId("reservations")}`}>{dict.locations.reserve}</a>
        </Button>

        {location.directionsUrl && (
          <Button asChild variant="outline" size="sm">
            <a href={location.directionsUrl} target="_blank" rel="noreferrer noopener">
              <Navigation size={14} strokeWidth={2} aria-hidden="true" />
              {dict.locations.directions}
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  last = false,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 px-6 py-3.5 sm:px-7 ${last ? "" : "border-b border-ink"}`}
    >
      <dt className="u-meta-sm flex items-center gap-2.5 text-muted">
        <Icon size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-accent" />
        {label}
      </dt>
      <dd className="u-meta text-ink">{value}</dd>
    </div>
  );
}
