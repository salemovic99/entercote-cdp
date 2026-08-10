import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { LocaleProvider } from "@/components/layout/locale-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { CinematicPageTransition } from "@/components/motion";
import { dir, isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata, siteUrl } from "@/lib/seo";

import "@/styles/globals.css";

/**
 * The root layout.
 *
 * It lives under `[locale]` rather than at `app/` so `lang` and `dir` can be
 * set on the server from the route segment — the document arrives already in
 * the right direction, with no client-side mirroring and no flash. Next
 * supports this: dynamic segments above the root layout are root parameters.
 */

type LocaleParams = { locale: string };

/** Both locales are prerendered at build time. */
export function generateStaticParams(): LocaleParams[] {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    ...buildMetadata({
      locale,
      title:
        locale === "ar"
          ? `${dict.brand.name} | مطعم ستيك فاخر`
          : `${dict.brand.name} | Premium Steakhouse`,
      description: dict.hero.tagline,
    }),
    title: {
      default:
        locale === "ar"
          ? `${dict.brand.name} | مطعم ستيك فاخر`
          : `${dict.brand.name} | Premium Steakhouse`,
      template: `%s | ${dict.brand.shortName}`,
    },
    // Icons come from the `app/icon.png` file convention (the CdP monogram).
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<LocaleParams>;
}) {
  const { locale: raw } = await params;

  // The proxy only routes known locales, but a direct request for `/de` would
  // still reach here — 404 rather than render an English page under `lang="de"`.
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;

  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={dir(locale)} className={fontVariables}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:border-3 focus:border-ink focus:bg-green focus:px-5 focus:py-3 focus:text-paper"
        >
          {dict.nav.skipToContent}
        </a>

        <LocaleProvider locale={locale}>
          <ScrollProgress />
          <CinematicPageTransition />
          <SiteHeader locale={locale} dict={dict} />
          <main id="main" className="pt-[9.5rem]">
            {children}
          </main>
          <SiteFooter locale={locale} dict={dict} />
          <WhatsAppButton dict={dict} />
        </LocaleProvider>
      </body>
    </html>
  );
}
