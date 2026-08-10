import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { footerNav, socialLinks } from "@/data/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref } from "@/i18n/routing";

type SiteFooterProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Footer.
 *
 * White ground with a heavy top rule, the wordmark set large, and everything
 * else in mono — matching the reference's closing band.
 */
export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-3 border-ink bg-paper">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Image
              src={locale === "ar" ? "/brand/logo-black-ar.png" : "/brand/logo-black.png"}
              alt={dict.brand.name}
              width={locale === "ar" ? 1347 : 999}
              height={locale === "ar" ? 357 : 376}
              className="h-11 w-auto"
            />
            <p className="u-meta mt-5 text-muted">{dict.footer.tagline}</p>
            <p className="u-meta-sm mt-2 text-muted">
              {dict.brand.heritage} {"//"} {dict.brand.origin}
            </p>
          </div>

          <nav aria-label={dict.footer.navigate}>
            <h2 className="u-meta mb-4 text-accent">{dict.footer.navigate}</h2>
            <ul className="space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={sectionHref(locale, item.key)}
                    className="u-meta-sm text-ink transition-colors duration-150 hover:text-accent focus-visible:text-accent"
                  >
                    {item.label(dict)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.social}>
            <h2 className="u-meta mb-4 text-accent">{dict.footer.social}</h2>
            <ul className="space-y-2.5">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="u-meta-sm text-ink transition-colors duration-150 hover:text-accent focus-visible:text-accent"
                  >
                    {social.label(dict)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="u-meta mb-4 text-accent">{dict.footer.language}</h2>
            <LanguageSwitcher
              layout="stacked"
              label={dict.language.label}
              switchLabel={dict.language.switchTo}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t-3 border-ink pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="u-meta-sm text-muted">
            ©{year} {dict.brand.name}. {dict.footer.rights}
          </p>
          <p className="u-meta-sm text-muted">{dict.brand.heritage}</p>
        </div>
      </div>
    </footer>
  );
}
