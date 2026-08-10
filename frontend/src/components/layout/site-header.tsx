"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { AnimatedArrow } from "@/components/motion/animated-arrow";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { primaryNav } from "@/data/navigation";
import { useScrolledPast } from "@/hooks/useScrollProgress";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * The site header.
 *
 * Starts transparent over the hero, then takes a green ground with a gold
 * hairline once the page scrolls. Both states are driven by CSS transitions on
 * `background-color`, `color` and `height` — a boolean flip rather than a
 * per-frame scroll subscription, so the header re-renders twice in a session
 * instead of on every frame.
 */
export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const scrolled = useScrolledPast(32);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // The Arabic wordmark is a different lockup, not the Latin one re-set.
  const wordmark = locale === "ar" ? "/brand/logo-gold-ar.png" : "/brand/logo-gold.png";
  const wordmarkAspect = locale === "ar" ? 1347 / 357 : 999 / 376;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow]",
        "duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        scrolled ? "border-b border-gold/35 bg-green" : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1600px] items-center justify-between gap-6",
          "px-5 transition-[height] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] sm:px-8",
          scrolled ? "h-[4.5rem]" : "h-24",
        )}
      >
        {/* Wordmark. Scales down as the header contracts. */}
        <Link
          href={routeHref(locale, "home")}
          aria-label={dict.brand.name}
          className="group inline-flex shrink-0 items-center"
        >
          <Image
            src={wordmark}
            alt={dict.brand.name}
            width={locale === "ar" ? 1347 : 999}
            height={locale === "ar" ? 357 : 376}
            priority
            style={{ aspectRatio: wordmarkAspect }}
            className={cn(
              "w-auto origin-[center_left] transition-[height] duration-500",
              "ease-[cubic-bezier(0.22,0.61,0.36,1)] rtl:origin-[center_right]",
              scrolled ? "h-8 sm:h-9" : "h-10 sm:h-12",
            )}
          />
        </Link>

        {/* Desktop navigation. */}
        <nav aria-label={dict.nav.home} className="hidden items-center gap-9 lg:flex">
          {primaryNav.map((item) => {
            const target = routeHref(locale, item.key);
            const isActive = pathname === target || pathname.startsWith(`${target}/`);

            return (
              <Link
                key={item.key}
                href={target}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "u-meta relative py-2 text-white/85 transition-colors duration-200",
                  "hover:text-white focus-visible:text-white",
                  isActive && "text-white",
                )}
              >
                {item.label(dict)}

                {/* Gold active indicator, growing from the reading start. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 block h-px origin-[left] bg-gold",
                    "transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
                    "rtl:origin-[right]",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher
            className="hidden md:flex"
            tone="dark"
            label={dict.language.label}
            switchLabel={dict.language.switchTo}
          />

          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
            <Link href={routeHref(locale, "reservations")}>
              {dict.nav.reserve}
              <AnimatedArrow size={15} />
            </Link>
          </Button>

          {/* Mobile navigation trigger. */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                "inline-flex size-11 items-center justify-center border border-gold/50",
                "text-gold transition-colors duration-200 lg:hidden",
                "hover:bg-gold hover:text-black focus-visible:bg-gold focus-visible:text-black",
              )}
            >
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">{dict.nav.openMenu}</span>
            </SheetTrigger>

            <SheetContent side="end" closeLabel={dict.nav.closeMenu} className="px-7 pt-24 pb-8">
              <SheetTitle className="u-eyebrow mb-8">{dict.brand.shortName}</SheetTitle>

              <nav aria-label={dict.nav.home} className="flex flex-col">
                {primaryNav.map((item, index) => (
                  <SheetClose key={item.key} asChild>
                    <Link
                      href={routeHref(locale, item.key)}
                      className={cn(
                        "group flex items-baseline justify-between gap-4 border-b border-gold/25 py-5",
                        "u-display text-4xl text-white transition-colors duration-200",
                        "hover:text-gold focus-visible:text-gold",
                      )}
                    >
                      <span>{item.label(dict)}</span>
                      <span className="u-meta text-gold/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              {/* Reserve stays reachable without scrolling the panel. */}
              <div className="mt-8">
                <SheetClose asChild>
                  <Button asChild variant="gold" size="lg" className="w-full">
                    <Link href={routeHref(locale, "reservations")}>
                      {dict.nav.reserveTable}
                      <AnimatedArrow size={16} />
                    </Link>
                  </Button>
                </SheetClose>
              </div>

              <div className="mt-auto pt-10">
                <p className="u-eyebrow mb-3">{dict.language.label}</p>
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
