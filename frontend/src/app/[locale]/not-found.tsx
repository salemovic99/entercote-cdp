import Link from "next/link";

import { Button } from "@/components/ui/button";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";

/**
 * Not found.
 *
 * `not-found.tsx` renders outside the route's params, so the locale is not
 * available here — it falls back to the default locale rather than guessing.
 */
export default function NotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <div className="flex min-h-[70svh] items-center bg-green text-white">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8">
        <p className="u-meta u-numeral text-gold">404</p>
        <h1 className="u-display mt-6 text-[clamp(2.5rem,8vw,6rem)]">{dict.brand.shortName}</h1>
        <p className="mt-6 max-w-md text-gold-200">{dict.hero.tagline}</p>

        <Button asChild variant="gold" size="lg" className="mt-10">
          <Link href={routeHref(defaultLocale, "home")}>{dict.nav.home}</Link>
        </Button>
      </div>
    </div>
  );
}
