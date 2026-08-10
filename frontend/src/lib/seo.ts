import type { Metadata } from "next";

import { locales, localeTags, openGraphLocales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routing";

/**
 * Canonical site origin. Set `NEXT_PUBLIC_SITE_URL` per environment; the
 * fallback only keeps local builds from emitting relative canonical URLs.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

type PageMetaInput = {
  locale: Locale;
  /** Locale-agnostic path, e.g. `/menu`. Empty string for the homepage. */
  path?: string;
  title: string;
  description: string;
};

/**
 * Builds per-route, per-locale metadata with a correct canonical URL and a
 * full set of `hreflang` alternates, so each locale points at its own
 * canonical and declares the others as alternates.
 */
export function buildMetadata({ locale, path = "", title, description }: PageMetaInput): Metadata {
  const dict = getDictionary(locale);
  const canonical = `${siteUrl}${href(locale, path)}`;

  const languages = Object.fromEntries(
    locales.map((candidate) => [localeTags[candidate], `${siteUrl}${href(candidate, path)}`]),
  );

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...languages,
        // Lets search engines pick when no declared language matches.
        "x-default": `${siteUrl}${href("en", path)}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: dict.brand.name,
      title,
      description,
      url: canonical,
      locale: openGraphLocales[locale],
      alternateLocale: locales
        .filter((candidate) => candidate !== locale)
        .map((candidate) => openGraphLocales[candidate]),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/**
 * Restaurant structured data.
 *
 * Deliberately omits address, phone and opening hours: the real values are not
 * available, and emitting bracketed placeholder tokens into JSON-LD would
 * publish them as machine-readable claims. Fill these in — via
 * `address`/`telephone`/`openingHours` — once real data exists.
 */
export function restaurantJsonLd(locale: Locale) {
  const dict = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: dict.brand.name,
    alternateName: dict.brand.shortName,
    description: dict.hero.tagline,
    servesCuisine: "French",
    url: `${siteUrl}${href(locale, "")}`,
    inLanguage: localeTags[locale],
    logo: `${siteUrl}/brand/logo-gold.png`,
    image: `${siteUrl}/brand/real-sauce.jpg`,
  };
}
