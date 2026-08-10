import { Section, SectionEyebrow } from "@/components/layout/section";
import {
  DirectionalReveal,
  ImageReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The signature sauce.
 *
 * Green ground, white type, gold detail — the brand's core immersive panel.
 * The four steps run as a numbered sequence (sauce → steak → frites → the
 * perfect bite) connected by a gold rule, which is the cinematic transition the
 * brief asks for expressed as structure rather than as an animation.
 */
export function SignatureSauce({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="green" className="py-24 sm:py-32" labelledBy="sauce-heading">
      <SectionReveal>
        <SectionEyebrow index="02">{dict.sauce.eyebrow}</SectionEyebrow>
      </SectionReveal>

      <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Type column. */}
        <DirectionalReveal>
          <TextReveal
            as="h2"
            lines={[dict.sauce.titleLine1, dict.sauce.titleLine2]}
            className="u-display text-white"
            lineClassName="text-[clamp(2.5rem,6.5vw,5rem)]"
          />

          <p className="mt-8 max-w-lg text-base leading-relaxed text-gold-200">{dict.sauce.body}</p>

          <p className="u-meta mt-8 inline-block border border-gold/45 px-4 py-2 text-gold">
            {dict.sauce.recipeNote}
          </p>
        </DirectionalReveal>

        {/* The 1930 recipe still life — real photography. */}
        <DirectionalReveal reverse delay={0.1}>
          <ImageReveal className="aspect-3/4 border-3 border-gold/45">
            <BrandImage
              imageKey="storyHeritage"
              locale={locale}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-full w-full"
            />
          </ImageReveal>
        </DirectionalReveal>
      </div>

      {/* Sauce → steak → frites → the perfect bite. */}
      <StaggerContainer
        as="ol"
        className="mt-20 grid gap-0 border-t border-gold/35 sm:grid-cols-2 lg:grid-cols-4"
        stagger={0.09}
      >
        {dict.sauce.steps.map((step) => (
          <StaggerItem
            as="li"
            key={step.index}
            className="group border-b border-gold/35 p-7 sm:border-e sm:last:border-e-0 lg:p-8"
          >
            <span className="u-meta u-numeral text-gold">{step.index}</span>

            <h3 className="u-display mt-4 text-2xl text-white sm:text-3xl">{step.title}</h3>

            <p className="mt-3 text-sm leading-relaxed text-gold-200/85">{step.caption}</p>

            {/* Gold rule that draws in on hover, from the reading start. */}
            <span
              aria-hidden="true"
              className="mt-6 block h-px w-full origin-[left] scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-x-100 rtl:origin-[right]"
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
