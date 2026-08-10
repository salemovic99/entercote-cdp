import Link from "next/link";

import { Section, SectionEyebrow } from "@/components/layout/section";
import {
  AnimatedArrow,
  DirectionalReveal,
  ParallaxImage,
  SectionReveal,
  TextReveal,
} from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";

/**
 * The story teaser.
 *
 * Editorial two-column: the Art Nouveau dining-room photograph on one side
 * under a slow parallax, the heritage line on the other. In Arabic the whole
 * composition reverses, and each column still travels inward from its own
 * outer edge because `DirectionalReveal` derives its sign from the locale.
 */
export function StoryTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="cream" className="py-24 sm:py-32" labelledBy="story-heading">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <DirectionalReveal>
          <ParallaxImage className="aspect-3/4 border-3 border-black" amount={70}>
            <BrandImage
              imageKey="diningMural"
              locale={locale}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-full w-full"
            />
          </ParallaxImage>
        </DirectionalReveal>

        <DirectionalReveal reverse delay={0.08}>
          <SectionEyebrow index="04">{dict.story.eyebrow}</SectionEyebrow>

          <TextReveal
            as="h2"
            lines={[dict.story.titleLine1, dict.story.titleLine2]}
            className="u-display mt-7 text-green"
            lineClassName="text-[clamp(2.25rem,5vw,4rem)]"
          />

          <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-muted">{dict.story.body}</p>

          {/* Heritage marker — the only dated claim on the page, and it comes
              from the brand's own logotype and recipe card. */}
          <div className="mt-10 flex items-center gap-6 border-t border-gold/50 pt-6">
            <span className="u-display u-numeral text-5xl text-gold">1930</span>
            <span className="u-meta max-w-[12rem] text-ink-muted">
              {dict.brand.heritage} · {dict.brand.origin}
            </span>
          </div>

          <SectionReveal className="mt-10" delay={0.05}>
            <Button asChild variant="outline">
              <Link href={routeHref(locale, "story")}>
                {dict.story.readStory}
                <AnimatedArrow />
              </Link>
            </Button>
          </SectionReveal>
        </DirectionalReveal>
      </div>
    </Section>
  );
}
