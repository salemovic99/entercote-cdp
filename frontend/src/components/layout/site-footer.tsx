import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { AnimatedArrow } from "@/components/motion/animated-arrow";
import { footerNav, socialLinks } from "@/data/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";

type SiteFooterProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Footer on pure black — the one place the brand's absolute black is the
 * ground rather than a stroke.
 */
export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-3 border-gold/40 bg-black text-white">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Identity */}
          <div>
            <Image
              src={locale === "ar" ? "/brand/logo-gold-ar.png" : "/brand/logo-gold.png"}
              alt={dict.brand.name}
              width={locale === "ar" ? 1347 : 999}
              height={locale === "ar" ? 357 : 376}
              className="h-12 w-auto"
            />
            <p className="u-eyebrow mt-6">{dict.footer.tagline}</p>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              {dict.brand.heritage} · {dict.brand.origin}
            </p>
          </div>

          {/* Navigate */}
          <nav aria-label={dict.footer.navigate}>
            <h2 className="u-eyebrow mb-5">{dict.footer.navigate}</h2>
            <ul className="space-y-3">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={routeHref(locale, item.key)}
                    className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-gold focus-visible:text-gold"
                  >
                    {item.label(dict)}
                    <AnimatedArrow size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <nav aria-label={dict.footer.social}>
            <h2 className="u-eyebrow mb-5">{dict.footer.social}</h2>
            <ul className="space-y-3">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-gold focus-visible:text-gold"
                  >
                    {social.label(dict)}
                    <AnimatedArrow variant="up-right" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Language */}
          <div>
            <h2 className="u-eyebrow mb-5">{dict.footer.language}</h2>
            <LanguageSwitcher
              layout="stacked"
              tone="dark"
              label={dict.language.label}
              switchLabel={dict.language.switchTo}
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-gold/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="u-meta text-white/45">
            © {year} {dict.brand.name}. {dict.footer.rights}
          </p>
          <p className="u-meta text-white/45">{dict.brand.heritage}</p>
        </div>
      </div>
    </footer>
  );
}
