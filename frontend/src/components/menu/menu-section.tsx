import { Section } from "@/components/layout/section";
import { SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { categories, dishes, type Dish } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

/**
 * The menu.
 *
 * A zero-gutter tiled grid: each dish is a cell, adjacent cells share a single
 * rule (achieved with a 3px outer box and 3px dividers rather than per-cell
 * borders, so edges never double to 6px), and a few cells are given over to
 * imagery or to a solid black block for rhythm — the reference's layout.
 */
export function MenuSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("menu")} className="py-16 sm:py-24" labelledBy="menu-heading">
      {/* Masthead panel: headline block beside a captioned image. */}
      <SectionReveal>
        <div className="u-box u-block grid gap-0 lg:grid-cols-[1.15fr_1fr]">
          <div className="p-8 sm:p-12">
            <p className="u-meta text-accent">{dict.menuPreview.eyebrow}</p>
            <h2
              id="menu-heading"
              className="u-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)] text-ink"
            >
              {dict.menuPreview.titleLine1}
              <br />
              {dict.menuPreview.titleLine2}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              {dict.menuPreview.intro}
            </p>
          </div>

          <div className="relative border-t-3 border-ink lg:border-s-3 lg:border-t-0">
            <BrandImage
              imageKey="signatureEntrecote"
              locale={locale}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-full min-h-[16rem] w-full"
              imageClassName="object-cover grayscale"
            />
            {/* Stacked mono caption plates, as in the reference. */}
            <div className="absolute top-0 start-0 flex max-w-[13rem] flex-col">
              <span className="u-meta-sm border-b-3 border-e-3 border-ink bg-paper px-3 py-2.5 text-ink">
                {dict.menuPreview.eyebrow} — {dict.brand.shortName}
              </span>
              <span className="u-meta-sm border-b-3 border-e-3 border-ink bg-paper px-3 py-2.5 text-ink">
                {dict.brand.heritage}
              </span>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Category index. Cells all carry a bottom + end rule; the container's
          negative margin tucks the trailing row and column under the outer
          frame, so adjacent cells share one 3px edge instead of doubling to
          6px. Same technique for every tiled grid on the page. */}
      <div className="u-box mt-6 overflow-hidden">
        <StaggerContainer
          as="ul"
          className="-me-[3px] -mb-[3px] grid gap-0 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.04}
        >
          {categories.map((category, index) => (
            <StaggerItem as="li" key={category.id} className="border-ink border-b-3 border-e-3 p-5">
              <div className="flex items-baseline justify-between gap-3">
              <span className="u-meta u-numeral text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="u-meta-sm text-muted">
                  {String(dishes.filter((d) => d.category === category.id).length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="u-headline mt-3 text-xl text-ink">{category.name[locale]}</h3>
              <p className="u-meta-sm mt-2 text-muted">{category.caption[locale]}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Dish tiles. */}
      <div className="u-box mt-6 overflow-hidden">
        <StaggerContainer
          className="-me-[3px] -mb-[3px] grid grid-cols-1 gap-0 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.05}
        >
          {dishes.slice(0, 9).map((dish, index) => (
            <StaggerItem key={dish.id} className="border-ink border-b-3 border-e-3">
              <DishTile dish={dish} index={index} locale={locale} dict={dict} />
            </StaggerItem>
          ))}

          {/* Closing image cell — the reference's punctuation block. */}
          <StaggerItem className="border-ink border-b-3 border-e-3 bg-ink">
            <BrandImage
              imageKey="signatureFrites"
              locale={locale}
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="h-full min-h-[14rem] w-full"
              imageClassName="object-cover grayscale"
            />
          </StaggerItem>
        </StaggerContainer>
      </div>
    </Section>
  );
}

function DishTile({
  dish,
  index,
  locale,
  dict,
}: {
  dish: Dish;
  index: number;
  locale: Locale;
  dict: Dictionary;
}) {
  // Every third tile carries an image, so the grid never becomes a wall of text.
  const withImage = index % 3 === 1;

  return (
    <article className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <h3 className="u-headline text-xl text-ink sm:text-2xl">{dish.name[locale]}</h3>
        <span className="u-chip u-numeral shrink-0 text-ink">{dish.price[locale]}</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">{dish.description[locale]}</p>

      {withImage && (
        <div className="mt-5 border-3 border-ink">
          <BrandImage
            imageKey={dish.image}
            locale={locale}
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
            className="aspect-16/9 w-full"
            imageClassName="object-cover grayscale"
          />
        </div>
      )}

      {dish.featured && (
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <span className="u-chip border-accent bg-accent text-accent-ink">
            {dict.signature.eyebrow}
          </span>
        </div>
      )}
    </article>
  );
}
