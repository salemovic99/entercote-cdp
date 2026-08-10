import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * The site's route table. Paths are locale-agnostic here and get prefixed at
 * render time, so a new locale needs no routing changes.
 */
export const routes = {
  home: "",
  menu: "/menu",
  experience: "/experience",
  story: "/story",
  locations: "/locations",
  reservations: "/reservations",
} as const;

export type RouteKey = keyof typeof routes;

/** Builds a locale-prefixed href: `href("ar", "/menu") → "/ar/menu"`. */
export function href(locale: Locale, path: string = ""): string {
  const normalized = path === "/" ? "" : path;
  return `/${locale}${normalized}`;
}

export function routeHref(locale: Locale, key: RouteKey): string {
  return href(locale, routes[key]);
}

/**
 * Splits a pathname into its locale and the remainder. Used by the language
 * switcher so switching preserves the page the visitor is on rather than
 * dropping them back at the homepage.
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
  return href(target, rest);
}

/** All locale variants of a path — used for `hreflang` alternates. */
export function localeAlternates(path: string = ""): Record<string, string> {
  return Object.fromEntries(locales.map((locale) => [locale, href(locale, path)]));
}
