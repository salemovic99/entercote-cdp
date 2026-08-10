import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ExperienceSection } from "@/components/experience/experience-section";
import { Hero } from "@/components/hero/hero";
import { Pillars } from "@/components/layout/pillars";
import { Ticker } from "@/components/layout/ticker";
import { LocationsSection } from "@/components/locations/locations-section";
import { MenuSection } from "@/components/menu/menu-section";
import { ReserveSection } from "@/components/reservation/reserve-section";
import { FireToPlate } from "@/components/story/fire-to-plate";
import { StorySection } from "@/components/story/story-section";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata, restaurantJsonLd } from "@/lib/seo";

type PageParams = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title:
      locale === "ar"
        ? `${dict.brand.name} | مطعم ستيك فاخر`
        : `${dict.brand.name} | Premium Steakhouse`,
    description: dict.hero.tagline,
  });
}

/**
 * The site — a single page per locale.
 *
 * A server component that composes the section sequence and hands each one the
 * locale and dictionary. Nav items are in-page anchors into these sections, so
 * the ids here and the table in `i18n/routing.ts` must stay in step; every
 * section takes its id from `sectionId()` rather than hard-coding one.
 *
 * The ground is white throughout. The only dark surfaces are the ticker, the
 * pinned fire-to-plate sequence, and the occasional punctuation cell — depth
 * everywhere else comes from stroke weight and inversion.
 */
export default async function HomePage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      {/* Restaurant structured data. Address, phone and hours are deliberately
          absent — see `restaurantJsonLd`. Serialised from a locally-built
          object with no user input. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd(locale)) }}
      />

      <Hero locale={locale} dict={dict} />
      <Ticker items={dict.ticker.items} />

      <Pillars locale={locale} dict={dict} />
      <MenuSection locale={locale} dict={dict} />
      <StorySection locale={locale} dict={dict} />
      <FireToPlate locale={locale} dict={dict} />
      <ExperienceSection locale={locale} dict={dict} />
      <LocationsSection locale={locale} dict={dict} />
      <ReserveSection locale={locale} dict={dict} />
    </>
  );
}
