import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { FireToPlate } from "@/components/story/fire-to-plate";
import { SignatureSauce } from "@/components/story/signature-sauce";
import { StoryTeaser } from "@/components/story/story-teaser";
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
    path: "/story",
    title: dict.nav.story,
    description: dict.story.body,
  });
}

export default async function StoryPage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        index="03"
        eyebrow={dict.story.eyebrow}
        lines={[dict.story.titleLine1, dict.story.titleLine2]}
        intro={dict.story.body}
      />
      <StoryTeaser locale={locale} dict={dict} />
      <SignatureSauce locale={locale} dict={dict} />
      <FireToPlate locale={locale} dict={dict} />
    </>
  );
}
