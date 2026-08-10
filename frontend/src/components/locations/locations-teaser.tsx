import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";

import { Section, SectionEyebrow } from "@/components/layout/section";
import { AnimatedArrow, SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { locations, type Location } from "@/data/locations";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";
import { ordinal } from "@/lib/utils";

/**
 * Locations teaser.
 *
 * Every operational field is a placeholder token until real data lands, so the
 * "Get directions" affordance renders only when a location actually has a URL —
 * a dead link is worse than an absent one.
 */
export function LocationsTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="white" className="py-24 sm:py-32" labelledBy="locations-heading">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionReveal>
          <SectionEyebrow index="07">{dict.locations.eyebrow}</SectionEyebrow>
          <h2
            id="locations-heading"
            className="u-display mt-6 max-w-2xl text-[clamp(2.25rem,5.5vw,4.5rem)] text-green"
          >
            {dict.locations.title}
          </h2>
          <p className="mt-5 max-w-md text-base text-ink-muted">{dict.locations.intro}</p>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <Button asChild variant="outline">
            <Link href={routeHref(locale, "locations")}>
              {dict.locations.viewAll}
              <AnimatedArrow />
            </Link>
          </Button>
        </SectionReveal>
      </div>

      <StaggerContainer className="mt-16 grid gap-0 lg:grid-cols-2" stagger={0.08}>
        {locations.map((location, index) => (
          <StaggerItem
            key={location.id}
            className="border-3 border-black lg:not-first:border-s-0"
          >
            <LocationCard
              location={location}
              index={index}
              locale={locale}
              dict={dict}
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}

function LocationCard({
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
    <article className="flex h-full flex-col p-7 sm:p-9">
      <div className="flex items-baseline justify-between gap-4">
        <span className="u-meta u-numeral text-gold">{ordinal(index)}</span>
        <span className="u-eyebrow">{location.city[locale]}</span>
      </div>

      <h3 className="u-display mt-5 text-3xl text-green sm:text-4xl">{location.name[locale]}</h3>

      <dl className="mt-8 space-y-5 border-t border-gold/40 pt-6">
        <DetailRow icon={MapPin} label={dict.locations.address} value={location.address[locale]} />
        <DetailRow icon={Clock} label={dict.locations.hours} value={location.hours[locale]} />
        <DetailRow icon={Phone} label={dict.locations.phone} value={location.phone[locale]} />
      </dl>

      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        <Button asChild variant="solid" size="sm">
          <Link href={routeHref(locale, "reservations")}>
            {dict.locations.reserve}
            <AnimatedArrow size={15} />
          </Link>
        </Button>

        {/* Rendered only once a real map URL exists. */}
        {location.directionsUrl && (
          <Button asChild variant="ghost" size="sm" className="text-green">
            <a href={location.directionsUrl} target="_blank" rel="noreferrer noopener">
              <Navigation size={15} strokeWidth={1.5} aria-hidden="true" />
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
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <Icon size={17} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
      <div>
        <dt className="u-eyebrow">{label}</dt>
        <dd className="mt-1.5 text-sm text-ink-muted">{value}</dd>
      </div>
    </div>
  );
}
