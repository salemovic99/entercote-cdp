import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FinalCta } from "@/components/layout/final-cta";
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
    path: "/locations",
    title: dict.nav.locations,
    description: dict.locations.intro,
  });
}

export default async function LocationsPage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        index="04"
        eyebrow={dict.locations.eyebrow}
        lines={[dict.locations.title]}
        intro={dict.locations.intro}
      />
      <LocationsTeaser locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
