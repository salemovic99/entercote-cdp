import { Section, SectionBar } from "@/components/layout/section";
import { DirectionalReveal, SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

/**
 * The story — the sauce, the 1930 heritage, and the four-step sequence.
 *
 * Two stacked bordered panels: a black-barred headline block over an image /
 * text split, then the sequence as a tiled row. The `1930` numeral is set at
 * display scale in bordeaux, which is the only place a number carries that
 * much weight on the page.
 */
export function StorySection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("story")} className="pb-16 sm:pb-24" labelledBy="story-heading">
      <SectionReveal>
        <div className="u-box u-block">
          <SectionBar id="story-heading" index="//" accent>
            {dict.story.eyebrow}
          </SectionBar>

          <div className="grid gap-0 lg:grid-cols-[1fr_1.1fr]">
            {/* The 1930 recipe still life — real photography. */}
            <DirectionalReveal className="border-b-3 border-ink lg:border-e-3 lg:border-b-0">
              <BrandImage
                imageKey="storyHeritage"
                locale={locale}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-full min-h-[20rem] w-full"
                imageClassName="object-cover grayscale contrast-[1.1]"
              />
            </DirectionalReveal>

            <DirectionalReveal reverse delay={0.08} className="p-8 sm:p-12">
              <h3 className="u-display text-[clamp(2rem,5vw,3.75rem)] text-ink">
                {dict.sauce.titleLine1}
                <br />
                <span className="text-accent">{dict.sauce.titleLine2}</span>
              </h3>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">{dict.sauce.body}</p>

              <p className="u-chip mt-7 border-accent text-accent">{dict.sauce.recipeNote}</p>

              {/* Heritage marker. The only dated claim on the page, and it
                  comes from the brand's own logotype and recipe card. */}
              <div className="mt-9 flex items-center gap-6 border-t-3 border-ink pt-6">
                <span className="u-display u-numeral text-[3.5rem] leading-none text-accent">
                  1930
                </span>
                <span className="u-meta-sm max-w-[12rem] text-muted">
                  {dict.brand.heritage} {"//"} {dict.brand.origin}
                </span>
              </div>

              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">{dict.story.body}</p>
            </DirectionalReveal>
          </div>
        </div>
      </SectionReveal>

      {/* Sauce → steak → frites → the perfect bite. */}
      <div className="u-box mt-6 overflow-hidden">
        <StaggerContainer
          as="ol"
          className="-me-[3px] -mb-[3px] grid gap-0 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
        >
          {dict.sauce.steps.map((step) => (
            <StaggerItem
              as="li"
              key={step.index}
              className="group border-b-3 border-e-3 border-ink p-6 transition-colors duration-150 hover:bg-ink"
            >
              <span className="u-meta u-numeral text-accent">{step.index}</span>
              <h4 className="u-headline mt-3 text-xl text-ink transition-colors duration-150 group-hover:text-paper">
                {step.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted transition-colors duration-150 group-hover:text-paper/70">
                {step.caption}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}
