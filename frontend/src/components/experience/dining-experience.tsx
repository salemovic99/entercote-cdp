import Link from "next/link";

import { Section, SectionEyebrow } from "@/components/layout/section";
import { AnimatedArrow, ImageReveal, SectionReveal, TextReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { experiences } from "@/data/experiences";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";
import { ordinal } from "@/lib/utils";

/**
 * Dining experience.
 *
 * Full-width image panels with overlaid type and a gold border — deliberately
 * not a card grid. Each panel is one large photograph the type sits inside,
 * which is the composition the brief calls for and the one the brand's own
 * interior photography suits.
 */
export function DiningExperience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="white" className="py-24 sm:py-32" labelledBy="experience-heading">
      <SectionReveal>
        <SectionEyebrow index="05">{dict.experience.eyebrow}</SectionEyebrow>
      </SectionReveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <TextReveal
          as="h2"
          lines={[dict.experience.titleLine1, dict.experience.titleLine2]}
          className="u-display text-green"
          lineClassName="text-[clamp(2.5rem,6vw,4.75rem)]"
        />
        <SectionReveal delay={0.1}>
          <p className="max-w-lg text-base leading-relaxed text-ink-muted lg:pb-3">
            {dict.experience.intro}
          </p>
        </SectionReveal>
      </div>

      <div className="mt-16 flex flex-col">
        {experiences.map((experience, index) => {
          const copy = dict.experience.items[index];

          return (
            <SectionReveal key={experience.id} delay={index * 0.06}>
              <Link
                href={`${routeHref(locale, "experience")}#${experience.anchor}`}
                className="group relative block border-3 border-black not-first:border-t-0"
              >
                <ImageReveal className="aspect-4/5 sm:aspect-16/9 lg:aspect-21/9">
                  <BrandImage
                    imageKey={experience.image}
                    locale={locale}
                    sizes="100vw"
                    className="h-full w-full"
                    imageClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
                  />
                </ImageReveal>

                {/* Scrim, so overlaid type keeps its contrast on any photograph. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.28)_50%,transparent_100%)]"
                />

                {/* Gold inset rule that draws on hover. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-gold/0 transition-colors duration-500 group-hover:border-gold/70"
                />

                <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10 lg:p-14">
                  <span className="u-meta u-numeral text-gold">{ordinal(index)}</span>

                  <h3 className="u-display mt-3 text-[clamp(1.875rem,4.5vw,3.5rem)] text-white">
                    {copy.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                    {copy.body}
                  </p>

                  <span className="u-meta mt-7 inline-flex items-center gap-2.5 text-gold">
                    {dict.experience.discover}
                    <AnimatedArrow variant="up-right" size={16} />
                  </span>
                </div>
              </Link>
            </SectionReveal>
          );
        })}
      </div>
    </Section>
  );
}
