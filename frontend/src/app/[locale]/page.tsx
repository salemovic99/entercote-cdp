import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FinalCta } from "@/components/layout/final-cta";
import { Ticker } from "@/components/layout/ticker";
import { BehindTheScenes } from "@/components/gallery/behind-the-scenes";
import { SocialGallery } from "@/components/gallery/social-gallery";
import { DiningExperience } from "@/components/experience/dining-experience";
import { Hero } from "@/components/hero/hero";
import { LocationsTeaser } from "@/components/locations/locations-teaser";
import { MenuPreview } from "@/components/menu/menu-preview";
import { SignatureDishes } from "@/components/menu/signature-dishes";
import { FireToPlate } from "@/components/story/fire-to-plate";
import { SignatureSauce } from "@/components/story/signature-sauce";
import { StoryTeaser } from "@/components/story/story-teaser";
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
    path: "",
    title:
      locale === "ar"
        ? `${dict.brand.name} | مطعم ستيك فاخر`
        : `${dict.brand.name} | Premium Steakhouse`,
    description: dict.hero.tagline,
  });
}

/**
 * The homepage.
 *
 * A server component that composes the section sequence and hands each one the
 * locale and dictionary. The narrative order is the one the brief specifies:
 * arrive → the steak → the menu → the sauce → fire to plate → the story → the
 * room → behind the scenes → locations → the gallery → reserve.
 *
 * The background walks white → black → green → black → cream → white → black →
 * cream → green, so no two adjacent sections share a ground.
 */
export default async function HomePage({ params }: { params: Promise<PageParams> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      {/* Restaurant structured data. Address, phone and hours are deliberately
          absent — see `restaurantJsonLd`. */}
      {/* Serialised from a locally-built object with no user input. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd(locale)) }}
      />

      <Hero locale={locale} dict={dict} />
      <Ticker items={dict.ticker.items} />

      <SignatureDishes locale={locale} dict={dict} />
      <MenuPreview locale={locale} dict={dict} />
      <SignatureSauce locale={locale} dict={dict} />
      <FireToPlate locale={locale} dict={dict} />
      <StoryTeaser locale={locale} dict={dict} />
      <DiningExperience locale={locale} dict={dict} />
      <BehindTheScenes locale={locale} dict={dict} />
      <LocationsTeaser locale={locale} dict={dict} />
      <SocialGallery locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
