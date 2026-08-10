import Link from "next/link";

import { Section, SectionEyebrow } from "@/components/layout/section";
import { AnimatedArrow, SectionReveal, StaggerContainer, StaggerItem, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { categories, dishesByCategory } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";
import { ordinal } from "@/lib/utils";

/**
 * Menu preview.
 *
 * An index rather than a menu: each category is one wide row that inverts to
 * green on hover, listing its own count. The full interactive menu lives on
 * `/menu`; this exists to establish the shape of the offering and send people
 * there.
 */
export function MenuPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="black" className="py-24 sm:py-32" labelledBy="menu-preview-heading">
      <SectionReveal>
        <SectionEyebrow>{dict.menuPreview.eyebrow}</SectionEyebrow>
      </SectionReveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <TextReveal
          as="h2"
          lines={[dict.menuPreview.titleLine1, dict.menuPreview.titleLine2]}
          className="u-display"
          lineClassName="text-[clamp(2.25rem,5.5vw,4.5rem)]"
        />
        <SectionReveal delay={0.1}>
          <p className="max-w-lg text-base leading-relaxed text-white/60 lg:pb-3">
            {dict.menuPreview.intro}
          </p>
        </SectionReveal>
      </div>

      <StaggerContainer as="ul" className="mt-16 border-t border-gold/30" stagger={0.05}>
        {categories.map((category, index) => {
          const count = dishesByCategory(category.id).length;

          return (
            <StaggerItem as="li" key={category.id} className="border-b border-gold/30">
              <Link
                href={`${routeHref(locale, "menu")}#${category.id}`}
                className="group flex flex-wrap items-center gap-x-8 gap-y-3 px-2 py-7 transition-colors duration-300 hover:bg-green focus-visible:bg-green sm:px-5"
              >
                <span className="u-meta u-numeral w-10 shrink-0 text-gold">{ordinal(index)}</span>

                <span className="u-display flex-1 text-3xl text-white transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-4xl">
                  {category.name[locale]}
                </span>

                <span className="hidden max-w-xs flex-1 text-sm text-white/50 md:block">
                  {category.caption[locale]}
                </span>

                <span className="u-meta u-numeral shrink-0 text-white/40">
                  {String(count).padStart(2, "0")}
                </span>

                <span className="u-meta hidden shrink-0 items-center gap-2 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:inline-flex">
                  {dict.menuPreview.viewCategory}
                  <AnimatedArrow size={14} />
                </span>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <SectionReveal className="mt-12" delay={0.05}>
        <Button asChild variant="gold" size="lg">
          <Link href={routeHref(locale, "menu")}>
            {dict.menuPreview.openMenu}
            <AnimatedArrow />
          </Link>
        </Button>
      </SectionReveal>
    </Section>
  );
}
