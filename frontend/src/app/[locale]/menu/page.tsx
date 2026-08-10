import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { MenuPreview } from "@/components/menu/menu-preview";
import { SignatureDishes } from "@/components/menu/signature-dishes";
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
    path: "/menu",
    title: dict.nav.menu,
    description: dict.menuPreview.intro,
  });
}

export default async function MenuPage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        index="01"
        eyebrow={dict.menuPreview.eyebrow}
        lines={[dict.menuPreview.titleLine1, dict.menuPreview.titleLine2]}
        intro={dict.menuPreview.intro}
      />
      <SignatureDishes locale={locale} dict={dict} />
      <MenuPreview locale={locale} dict={dict} />
    </>
  );
}
