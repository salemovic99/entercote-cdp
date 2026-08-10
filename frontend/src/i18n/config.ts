/**
 * Locale configuration.
 *
 * Adding a language is two edits: append it to `locales` here, and add the
 * matching dictionary in `./dictionaries`. Everything else — routing, the
 * switcher, hreflang, the sitemap, static generation — derives from this list.
 */

export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Text direction per locale. */
export type Direction = "ltr" | "rtl";

const directions: Record<Locale, Direction> = {
  en: "ltr",
  ar: "rtl",
};

export function dir(locale: Locale): Direction {
  return directions[locale];
}

/**
 * Sign multiplier for direction-aware motion. Every horizontal animation
 * multiplies its x-offset by this, so slides, nav transitions, step
 * progression and the page curtain all reverse naturally in Arabic rather
 * than being mirrored by a CSS hack.
 */
export function directionSign(locale: Locale): 1 | -1 {
  return dir(locale) === "rtl" ? -1 : 1;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** BCP-47 tags used for `hreflang` and Open Graph locale metadata. */
export const localeTags: Record<Locale, string> = {
  en: "en",
  ar: "ar",
};

export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_SA",
};

/** Native, self-referential label — always shown in its own script. */
export const localeLabels: Record<Locale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  ar: { short: "AR", native: "العربية" },
};
