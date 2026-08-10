import Link from "next/link";

import { Section, SectionEyebrow } from "@/components/layout/section";
import {
  AnimatedArrow,
  DirectionalReveal,
  ImageReveal,
  SectionReveal,
  TextReveal,
} from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { Button } from "@/components/ui/button";
import { featuredDishes } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";
import { ordinal } from "@/lib/utils";

/**
 * Signature dishes.
 *
 * Asymmetric by construction: the first entry takes a tall portrait frame and
 * the rest stack beside it, so the composition never reads as an even card
 * grid. Rows alternate their reveal direction, and because the whole thing is
 * built on logical properties the order inverts wholesale in Arabic.
 */
export function SignatureDishes({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [lead, ...rest] = featuredDishes;

  return (
    <Section tone="white" className="py-24 sm:py-32" labelledBy="signature-heading">
      <SectionReveal>
        <SectionEyebrow index="01">{dict.signature.eyebrow}</SectionEyebrow>
      </SectionReveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <TextReveal
          as="h2"
          lines={[dict.signature.titleLine1, dict.signature.titleLine2]}
          className="u-display text-green"
          lineClassName="text-[clamp(2.5rem,6.5vw,5.25rem)]"
        />

        <SectionReveal delay={0.1}>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted lg:pb-3">
            {dict.signature.intro}
          </p>
        </SectionReveal>
      </div>

      {/* Zero-gutter tiling: panels share a single 3px stroke. */}
      <div className="mt-16 grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {lead && (
          <DirectionalReveal className="border-3 border-black">
            <DishTile dish={lead} index={0} locale={locale} dict={dict} orientation="portrait" />
          </DirectionalReveal>
        )}

        <div className="flex flex-col">
          {rest.map((dish, index) => (
            <DirectionalReveal
              key={dish.id}
              reverse
              delay={0.08 * (index + 1)}
              className="flex-1 border-3 border-black lg:border-s-0"
            >
              <DishTile
                dish={dish}
                index={index + 1}
                locale={locale}
                dict={dict}
                orientation="landscape"
              />
            </DirectionalReveal>
          ))}
        </div>
      </div>

      <SectionReveal className="mt-12" delay={0.05}>
        <Button asChild variant="outline" size="lg">
          <Link href={routeHref(locale, "menu")}>
            {dict.signature.viewFullMenu}
            <AnimatedArrow />
          </Link>
        </Button>
      </SectionReveal>
    </Section>
  );
}

function DishTile({
  dish,
  index,
  locale,
  dict,
  orientation,
}: {
  dish: (typeof featuredDishes)[number];
  index: number;
  locale: Locale;
  dict: Dictionary;
  orientation: "portrait" | "landscape";
}) {
  return (
    <article className="group flex h-full flex-col bg-white">
      <ImageReveal className={orientation === "portrait" ? "aspect-4/5" : "aspect-16/10"}>
        <BrandImage
          imageKey={dish.image}
          locale={locale}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-full w-full"
          imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
        />
      </ImageReveal>

      <div className="flex flex-1 flex-col border-t-3 border-black p-6 sm:p-8">
        <span className="u-meta u-numeral text-gold">{ordinal(index)}</span>

        <h3 className="u-display mt-4 text-3xl text-green sm:text-4xl">{dish.name[locale]}</h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
          {dish.description[locale]}
        </p>

        <div className="mt-auto flex items-baseline justify-between gap-4 border-t border-gold/40 pt-5">
          <span className="u-eyebrow">{dict.signature.priceLabel}</span>
          <span className="u-meta u-numeral text-base text-green">{dish.price[locale]}</span>
        </div>
      </div>
    </article>
  );
}
