import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, locales, type Locale } from "@/i18n/config";

/**
 * Locale routing (Next 16 renamed the Middleware convention to Proxy).
 *
 * Every page lives under `/en/...` or `/ar/...`. Anything arriving without a
 * locale prefix is redirected to the visitor's best match, so `/menu` lands on
 * `/en/menu` or `/ar/menu` rather than 404ing.
 */

/**
 * Minimal `Accept-Language` negotiation. Parses the header's q-values, sorts
 * by preference, and returns the first supported language — matching on the
 * primary subtag so `ar-SA`, `ar-EG` and `ar` all resolve to Arabic.
 */
function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      const quality = q ? Number.parseFloat(q.split("=")[1]) : 1;
      return { tag: tag.trim().toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality };
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of ranked) {
    const primary = tag.split("-")[0];
    const match = locales.find((locale) => locale === primary);
    if (match) return match;
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) return NextResponse.next();

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  /**
   * Skips Next internals, the metadata routes, and anything with a file
   * extension — `/brand/*.jpg` must never be rewritten to `/en/brand/*.jpg`.
   */
  matcher: ["/((?!api|_next|brand|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
