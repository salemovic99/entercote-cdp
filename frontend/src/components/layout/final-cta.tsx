import Link from "next/link";

import { SectionEyebrow } from "@/components/layout/section";
import { AnimatedArrow, MagneticButton, SectionReveal, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routeHref } from "@/i18n/routing";

/**
 * The closing call to action.
 *
 * A full-viewport Brunswick Green panel — the single largest area of brand
 * colour on the page — with the gold lattice at low opacity so the ground has
 * texture without becoming a pattern.
 */
export function FinalCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate flex min-h-[85svh] items-center overflow-hidden bg-green text-white"
    >
      <div aria-hidden="true" className="u-lattice absolute inset-0 -z-10 opacity-[0.07]" />

      <div className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionReveal>
          <SectionEyebrow index="09">{dict.finalCta.eyebrow}</SectionEyebrow>
        </SectionReveal>

        <TextReveal
          as="h2"
          lines={[dict.finalCta.titleLine1, dict.finalCta.titleLine2]}
          className="u-display mt-8"
          lineClassName="text-[clamp(3rem,10vw,8.5rem)]"
        />

        <SectionReveal delay={0.1}>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-gold-200 sm:text-lg">
            {dict.finalCta.body}
          </p>
        </SectionReveal>

        <SectionReveal className="mt-12" delay={0.15}>
          <MagneticButton strength={14}>
            <Button asChild variant="gold" size="lg">
              <Link href={routeHref(locale, "reservations")}>
                {dict.finalCta.cta}
                <AnimatedArrow size={20} />
              </Link>
            </Button>
          </MagneticButton>
        </SectionReveal>
      </div>
    </section>
  );
}
