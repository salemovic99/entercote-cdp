import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { LocationsTeaser } from "@/components/locations/locations-teaser";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";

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
    path: "/reservations",
    title: dict.nav.reservations,
    description: dict.finalCta.body,
  });
}

/**
 * Reservations.
 *
 * The five-step booking flow (date → guests → time → details → confirmation)
 * is Phase 2. This page currently establishes the route, its metadata and its
 * masthead so navigation and `hreflang` are complete.
 */
export default async function ReservationsPage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        index="05"
        eyebrow={dict.finalCta.eyebrow}
        lines={[dict.finalCta.titleLine1, dict.finalCta.titleLine2]}
        intro={dict.finalCta.body}
      />
      <LocationsTeaser locale={locale} dict={dict} />
    </>
  );
}
