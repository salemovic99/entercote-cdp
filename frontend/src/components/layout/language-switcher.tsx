"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useLocale } from "@/hooks/useLocale";
import { locales, localeLabels, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  className?: string;
  /** `inline` is the `EN | AR` desktop pair; `stacked` is the mobile list. */
  layout?: "inline" | "stacked";
  label: string;
  /** Pre-resolved announcement for the inactive locale, in its own script. */
  switchLabel: string;
  tone?: "light" | "dark";
};

/**
 * Language switcher.
 *
 * Switching is a real navigation to the same page under the other locale, not
 * a client-side state toggle — so `lang` and `dir` are re-rendered on the
 * server and the URL stays shareable. `switchLocalePath` preserves the current
 * path, so a visitor reading `/en/menu` lands on `/ar/menu`, never the
 * homepage.
 *
 * Each option is labelled in its own script (`English` / `العربية`) so a screen
 * reader announces it with the right pronunciation, and the inactive one
 * carries an explicit language attribute for the same reason.
 */
export function LanguageSwitcher({
  className,
  layout = "inline",
  label,
  switchLabel,
  tone = "light",
}: LanguageSwitcherProps) {
  const active = useLocale();
  const pathname = usePathname();

  return (
    <nav
      aria-label={label}
      className={cn(
        "flex items-center",
        layout === "inline" ? "gap-0" : "flex-col items-start gap-3",
        className,
      )}
    >
      {locales.map((locale, index) => {
        const isActive = locale === active;
        const target = switchLocalePath(pathname, locale);

        return (
          <span key={locale} className="inline-flex items-center">
            {layout === "inline" && index > 0 && (
              <span
                aria-hidden="true"
                className={cn("mx-2 h-3 w-px", tone === "dark" ? "bg-gold/50" : "bg-green/30")}
              />
            )}

            <Link
              href={target}
              hrefLang={locale}
              lang={locale}
              aria-current={isActive ? "true" : undefined}
              // Announce the destination language, in that language.
              aria-label={isActive ? undefined : switchLabel}
              className={cn(
                "u-meta relative py-1 transition-colors duration-200",
                layout === "stacked" && "text-sm",
                isActive
                  ? tone === "dark"
                    ? "text-gold"
                    : "text-green"
                  : tone === "dark"
                    ? "text-white/55 hover:text-white"
                    : "text-ink-muted hover:text-green",
              )}
            >
              {layout === "inline" ? localeLabels[locale].short : localeLabels[locale].native}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 block h-px bg-gold"
                />
              )}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}

export type { Locale };
