"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { primaryNav } from "@/data/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref, sectionId, sections } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * The site header.
 *
 * Fixed, on a white ground with a 3px black bottom rule — the reference's
 * masthead. It does not change on scroll; in this design language the header
 * is a structural edge, not a surface that fades in.
 *
 * The site is one page, so nav items are in-page anchors. The active item is
 * tracked with an IntersectionObserver rather than by pathname.
 */
export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  const wordmark = locale === "ar" ? "/brand/logo-black-ar.png" : "/brand/logo-black.png";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-3 border-ink bg-paper">
      <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          href={sectionHref(locale, "home")}
          aria-label={dict.brand.name}
          className="inline-flex shrink-0 items-center"
        >
          <Image
            src={wordmark}
            alt={dict.brand.name}
            width={locale === "ar" ? 1347 : 999}
            height={locale === "ar" ? 357 : 376}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        {/* Desktop navigation. */}
        <nav aria-label={dict.nav.home} className="hidden items-center gap-8 lg:flex">
          {primaryNav.map((item) => {
            const isActive = active === sectionId(item.key);

            return (
              <Link
                key={item.key}
                href={sectionHref(locale, item.key)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "u-meta relative py-2 text-base transition-colors duration-150",
                  "font-display font-bold tracking-normal",
                  isActive ? "text-accent" : "text-ink hover:text-accent",
                )}
              >
                {item.label(dict)}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 block h-0.5 origin-[left] bg-accent",
                    "transition-transform duration-200 rtl:origin-[right]",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher
            className="hidden md:flex"
            label={dict.language.label}
            switchLabel={dict.language.switchTo}
          />

          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link href={sectionHref(locale, "reservations")}>{dict.nav.reserve}</Link>
          </Button>

          {/* Mobile navigation. */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                "inline-flex size-11 items-center justify-center border-3 border-ink bg-paper",
                "text-ink transition-colors duration-150 lg:hidden",
                "hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper",
              )}
            >
              <Menu size={20} strokeWidth={2.5} aria-hidden="true" />
              <span className="sr-only">{dict.nav.openMenu}</span>
            </SheetTrigger>

            <SheetContent side="end" closeLabel={dict.nav.closeMenu} className="px-6 pt-24 pb-8">
              <SheetTitle className="u-meta mb-6 text-paper/60">{dict.brand.shortName}</SheetTitle>

              <nav aria-label={dict.nav.home} className="flex flex-col border-t-3 border-paper">
                {primaryNav.map((item, index) => (
                  <SheetClose key={item.key} asChild>
                    <Link
                      href={sectionHref(locale, item.key)}
                      className={cn(
                        "flex items-baseline justify-between gap-4 border-b-3 border-paper py-5",
                        "u-headline text-3xl text-paper transition-colors duration-150",
                        "hover:text-accent-soft focus-visible:text-accent-soft",
                      )}
                    >
                      <span>{item.label(dict)}</span>
                      <span className="u-meta u-numeral text-paper/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-8">
                <SheetClose asChild>
                  <Button asChild variant="onDark" size="lg" className="w-full">
                    <Link href={sectionHref(locale, "reservations")}>{dict.nav.reserveTable}</Link>
                  </Button>
                </SheetClose>
              </div>

              <div className="mt-auto pt-10">
                <p className="u-meta mb-3 text-paper/60">{dict.language.label}</p>
                <LanguageSwitcher
                  layout="stacked"
                  tone="dark"
                  label={dict.language.label}
                  switchLabel={dict.language.switchTo}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/**
 * Tracks which section is in view, for the nav's active state.
 *
 * An IntersectionObserver rather than a scroll listener: the browser does the
 * intersection maths off the main thread and only calls back when a section
 * actually crosses the threshold, so the nav re-renders once per section
 * instead of once per frame.
 */
function useActiveSection(): string {
  const [active, setActive] = useState<string>(sections.home);

  useEffect(() => {
    const ids = Object.values(sections).filter((id) => id !== sections.home);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry nearest the top of the viewport among those visible,
        // so overlapping tall sections resolve to the one being read.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      // Top band of the viewport, just below the fixed header.
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}
