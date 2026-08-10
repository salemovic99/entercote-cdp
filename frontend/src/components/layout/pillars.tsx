import { Section } from "@/components/layout/section";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { ImageKey } from "@/data/images";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The three-panel strip directly under the ticker — the reference's
 * `THE SAUCE / … / THE ROOM` row.
 *
 * Two image panels flanking a text panel, sharing a single frame. The centre
 * panel is text on white, which stops the row from reading as a gallery and
 * gives the section its editorial weight.
 */
export function Pillars({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const panels: { id: string; image: ImageKey; title: string; caption: string }[] = [
    {
      id: "sauce",
      image: "signatureSauceBoat",
      title: dict.sauce.steps[0].title,
      caption: dict.sauce.steps[0].caption,
    },
    {
      id: "room",
      image: "diningSconces",
      title: dict.experience.items[1].title,
      caption: dict.experience.items[1].body,
    },
  ];

  return (
    <Section className="py-16 sm:py-24" labelledBy="pillars-heading">
      <div className="u-box u-block overflow-hidden">
        <StaggerContainer
          className="-me-[3px] -mb-[3px] grid gap-0 lg:grid-cols-3"
          stagger={0.08}
        >
          {/* Leading image panel. */}
          <StaggerItem className="group relative border-b-3 border-e-3 border-ink">
            <PanelImage panel={panels[0]} locale={locale} />
          </StaggerItem>

          {/* Centre text panel. */}
          <StaggerItem className="border-b-3 border-e-3 border-ink p-8 sm:p-10">
            <span className="u-chip border-ink bg-ink text-paper">{dict.signature.eyebrow}</span>

            <h2 id="pillars-heading" className="u-display mt-5 text-[clamp(1.875rem,4vw,3rem)] text-ink">
              {dict.signature.titleLine1}
              <br />
              <span className="text-accent">{dict.signature.titleLine2}</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted">{dict.signature.intro}</p>

            <dl className="mt-8 border-t-3 border-ink">
              {dict.sauce.steps.slice(0, 3).map((step) => (
                <div
                  key={step.index}
                  className="flex items-baseline justify-between gap-4 border-b border-ink py-3"
                >
                  <dt className="u-meta-sm text-muted">{step.title}</dt>
                  <dd className="u-meta u-numeral text-ink">{step.index}</dd>
                </div>
              ))}
            </dl>
          </StaggerItem>

          {/* Trailing image panel. */}
          <StaggerItem className="group relative border-b-3 border-e-3 border-ink">
            <PanelImage panel={panels[1]} locale={locale} />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </Section>
  );
}

function PanelImage({
  panel,
  locale,
}: {
  panel: { image: ImageKey; title: string; caption: string };
  locale: Locale;
}) {
  return (
    <>
      <BrandImage
        imageKey={panel.image}
        locale={locale}
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="h-full min-h-[22rem] w-full"
        imageClassName="object-cover grayscale transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
      />

      <div className="absolute inset-x-0 bottom-0 border-t-3 border-ink bg-paper p-5">
        <h3 className="u-headline text-lg text-ink sm:text-xl">{panel.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{panel.caption}</p>
      </div>
    </>
  );
}
