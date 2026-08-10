import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DiningExperience } from "@/components/experience/dining-experience";
import { BehindTheScenes } from "@/components/gallery/behind-the-scenes";
import { FinalCta } from "@/components/layout/final-cta";
import { PageHeader } from "@/components/layout/page-header";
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
    path: "/experience",
    title: dict.nav.experience,
    description: dict.experience.intro,
  });
}

export default async function ExperiencePage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        index="02"
        eyebrow={dict.experience.eyebrow}
        lines={[dict.experience.titleLine1, dict.experience.titleLine2]}
        intro={dict.experience.intro}
      />
      <DiningExperience locale={locale} dict={dict} />
      <BehindTheScenes locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
