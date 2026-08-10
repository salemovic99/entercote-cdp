import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * The site is a single page per locale. What used to be routes are now
 * sections on that page, addressed by anchor.
 *
 * Keeping this table means nav, footer and any in-page CTA all agree on the
 * section ids, and a section can be renamed in exactly one place.
 */
export const sections = {
  home: "top",
  menu: "menu",
  experience: "experience",
  story: "story",
  locations: "locations",
  reservations: "reserve",
} as const;

export type SectionKey = keyof typeof sections;

/** The bare locale root, e.g. `/ar`. */
export function href(locale: Locale): string {
  return `/${locale}`;
}

/** A locale-qualified anchor, e.g. `/ar#menu`. */
export function sectionHref(locale: Locale, key: SectionKey): string {
  const id = sections[key];
  return id === sections.home ? `/${locale}` : `/${locale}#${id}`;
}

/** The raw element id for a section, for `id=` attributes and scrollspy. */
export function sectionId(key: SectionKey): string {
  return sections[key];
}

/**
 * Splits a pathname into its locale and remainder. Used by the language
 * switcher — with a single page the remainder is almost always empty, but
 * this keeps the switcher correct if routes are ever reintroduced.
 */
export function splitLocale(pathname: string): { locale: Locale; rest: string } {
  const segments = pathname.split("/").filter(Boolean);
  const [first, ...rest] = segments;

  if (isLocale(first)) {
    return { locale: first, rest: rest.length ? `/${rest.join("/")}` : "" };
  }

  return { locale: defaultLocale, rest: pathname === "/" ? "" : pathname };
}

/** Swaps the locale on a pathname, keeping the rest of the path intact. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const { rest } = splitLocale(pathname);
  return `/${target}${rest}`;
}

/** All locale variants of the page — used for `hreflang` alternates. */
export function localeAlternates(): Record<string, string> {
  return Object.fromEntries(locales.map((locale) => [locale, href(locale)]));
}
