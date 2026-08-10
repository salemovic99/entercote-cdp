import Image from "next/image";
import Link from "next/link";

import { ContactBar } from "@/components/layout/contact-bar";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref } from "@/i18n/routing";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * The site header.
 *
 * White ground with a 3px black bottom rule, sitting under the black contact
 * bar in one fixed stack. It does not change on scroll; in this design language
 * the header is a structural edge, not a surface that fades in.
 *
 * The wordmark is centred and carries the header on its own — there are no
 * section links. A three-column grid with equal-weight outer tracks keeps the
 * logo on the page's true centre line regardless of how wide the language
 * switcher and the reserve button turn out to be in either locale.
 *
 * No client state remains, so this is a server component; only the language
 * switcher inside it is interactive.
 */
export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const wordmark = locale === "ar" ? "/brand/logo-black-ar.png" : "/brand/logo-black.png";

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <ContactBar dict={dict} />

      <header className="border-b-3 border-ink bg-paper">
        <div className="mx-auto grid h-28 w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6">
          {/* `min-w-0` on the outer tracks so that if the row ever runs out of
              room at 320px the controls compress instead of shouldering the
              logo off the centre line. */}
          <div className="min-w-0 justify-self-start">
            <LanguageSwitcher label={dict.language.label} switchLabel={dict.language.switchTo} />
          </div>

          <Link
            href={sectionHref(locale, "home")}
            aria-label={dict.brand.name}
            className="justify-self-center"
          >
            <Image
              src={wordmark}
              alt={dict.brand.name}
              width={locale === "ar" ? 1347 : 999}
              height={locale === "ar" ? 357 : 376}
              priority
              // The Arabic lockup is nearly half again as wide as the Latin one
              // at the same height, so it is held a step smaller until there is
              // room for it.
              className={
                locale === "ar"
                  ? "h-7 w-auto sm:h-12 lg:h-14"
                  : "h-10 w-auto sm:h-14 lg:h-16"
              }
            />
          </Link>

          <div className="min-w-0 justify-self-end">
            <Button asChild variant="accent" size="sm">
              <Link href={sectionHref(locale, "reservations")}>{dict.nav.reserve}</Link>
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
