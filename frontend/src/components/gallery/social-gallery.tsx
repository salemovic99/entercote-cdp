import { Section, SectionEyebrow } from "@/components/layout/section";
import { AnimatedArrow, SectionReveal, StaggerContainer, StaggerItem } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { galleryFrames } from "@/data/experiences";
import { socialLinks } from "@/data/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Editorial masonry gallery.
 *
 * Built with CSS columns rather than a grid: frames keep their natural
 * proportions and flow into an uneven, editorial rhythm instead of being
 * cropped to a uniform tile. `break-inside-avoid` keeps a frame from splitting
 * across a column.
 */
export function SocialGallery({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="cream" className="py-24 sm:py-32" labelledBy="gallery-heading">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionReveal>
          <SectionEyebrow index="08">{dict.social.eyebrow}</SectionEyebrow>
          <h2 id="gallery-heading" className="u-display mt-6 text-[clamp(2.25rem,5.5vw,4.5rem)] text-green">
            {dict.social.title}
          </h2>
          <p className="mt-5 max-w-md text-base text-ink-muted">{dict.social.intro}</p>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <ul className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group u-meta inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-green transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:text-gold"
                >
                  {social.label(dict)}
                  <AnimatedArrow variant="up-right" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>

      <StaggerContainer className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3" stagger={0.06}>
        {galleryFrames.map((frame, index) => (
          <StaggerItem key={frame.id} className="mb-5 break-inside-avoid">
            <figure className="group relative overflow-hidden border-3 border-black">
              <BrandImage
                imageKey={frame.image}
                locale={locale}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                intrinsicRatio
                className="w-full"
                imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06]"
              />

              {/* Overlay + gold mark on hover. */}
              <figcaption
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-green/0 opacity-0 transition-[background-color,opacity] duration-500 group-hover:bg-green/72 group-hover:opacity-100"
              >
                <span className="u-meta flex items-center gap-2 border border-gold px-4 py-2 text-gold">
                  {dict.social.viewPost}
                  <AnimatedArrow variant="up-right" size={14} />
                </span>
              </figcaption>

              <span className="u-meta u-numeral absolute top-4 start-4 text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
            </figure>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
