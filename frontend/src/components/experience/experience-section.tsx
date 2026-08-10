import { Section, SectionBar } from "@/components/layout/section";
import { SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { behindTheScenes, experiences } from "@/data/experiences";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

/**
 * The experience.
 *
 * Three full-width image panels with the type sitting in a bordered plate over
 * the photograph, followed by a behind-the-scenes strip. The plates keep the
 * type on a solid ground rather than relying on a scrim, which is both more
 * legible and more in keeping with the reference's hard-edged composition.
 */
export function ExperienceSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section
      id={sectionId("experience")}
      className="pb-16 sm:pb-24"
      labelledBy="experience-heading"
    >
      <SectionReveal>
        <div className="u-box u-block">
          <SectionBar id="experience-heading" index="//">
            {dict.experience.eyebrow}
          </SectionBar>

          <div className="p-8 sm:p-12">
            <h3 className="u-display max-w-3xl text-[clamp(2rem,5.5vw,4rem)] text-ink">
              {dict.experience.titleLine1} <span className="text-accent">{dict.experience.titleLine2}</span>
            </h3>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {dict.experience.intro}
            </p>
          </div>
        </div>
      </SectionReveal>

      <div className="u-box mt-6 overflow-hidden">
        <StaggerContainer
          className="-me-[3px] -mb-[3px] grid gap-0 lg:grid-cols-3"
          stagger={0.07}
        >
          {experiences.map((experience, index) => {
            const copy = dict.experience.items[index];

            return (
              <StaggerItem
                key={experience.id}
                className="group relative border-b-3 border-e-3 border-ink"
              >
                <BrandImage
                  imageKey={experience.image}
                  locale={locale}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="aspect-4/5 w-full"
                  imageClassName="object-cover grayscale transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                />

                {/* Type plate — a bordered white block, not an overlay. */}
                <div className="absolute inset-x-0 bottom-0 border-t-3 border-ink bg-paper p-6">
                  <span className="u-meta u-numeral text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="u-headline mt-2 text-xl text-ink sm:text-2xl">{copy.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{copy.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Behind the scenes — a mono-labelled strip of frames. */}
      <SectionReveal className="mt-6">
        <div className="u-box overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b-3 border-ink px-5 py-3">
            <span className="u-meta text-ink">{dict.behindTheScenes.eyebrow}</span>
            <span className="u-meta-sm text-muted">{dict.behindTheScenes.title}</span>
          </div>

          <ul
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
            tabIndex={0}
            aria-label={dict.behindTheScenes.title}
          >
            {behindTheScenes.map((frame, index) => (
              <li
                key={frame.id}
                className="w-[62vw] shrink-0 snap-start border-e-3 border-ink last:border-e-0 sm:w-[22rem]"
              >
                <BrandImage
                  imageKey={frame.image}
                  locale={locale}
                  sizes="(min-width: 640px) 22rem, 62vw"
                  className="aspect-4/3 w-full"
                  imageClassName="object-cover grayscale"
                />
                <div className="flex items-baseline gap-3 border-t-3 border-ink px-4 py-3">
                  <span className="u-meta u-numeral text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="u-meta text-ink">
                    {dict.behindTheScenes.frames[index].label}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </Section>
  );
}
