import { KnifeCut } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref, sectionId } from "@/i18n/routing";

import { HeroCopy } from "./hero-copy";

/**
 * The hero.
 *
 * The page opens on a Brunswick Green screen. A gold line draws down the
 * centre, widens into a knife, descends, and the screen splits along the cut
 * to reveal an extreme macro of the entrecôte. The title card settles onto it.
 *
 * The transition is the point: cutting is what this restaurant does, so the
 * cut is what introduces it. The device is factored into `<KnifeCut>` and
 * `<KnifeBlade>` so it can carry section transitions later.
 *
 * Still a server component. `<HeroCopy>` is the only client boundary, and the
 * photograph is a sibling of the cut rather than a child — it must stay in the
 * server render at full opacity for `priority` to emit its preload and for the
 * image to remain the LCP candidate. Covering it is fine; fading it is not.
 *
 * Note there is no `<SectionReveal>` here any more. It animates `y`, which
 * writes a transform, which would make this section the containing block for
 * the cut's fixed overlay and stop it covering the header.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id={sectionId("home")}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-9.5rem)] items-center overflow-hidden bg-ink"
    >
      <BrandImage
        imageKey="heroCut"
        locale={locale}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
        imageClassName="object-cover object-center"
      />

      {/* Measured against this crop, not guessed. The flat scrim carries the
          worst case (white 8.4:1, gold 3.26:1 on large display text); the
          gradient weights the centre band where the type actually sits. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/65" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80"
      />

      {/* Without this, a visitor with JS disabled gets the SSR'd sealed state
          for ever: a permanently green screen over invisible copy. */}
      <noscript>
        <style>{`[data-cut-overlay]{display:none!important}[data-cut-copy]{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <KnifeCut
        skipLabel={dict.hero.skipIntro}
        className="mx-auto w-full max-w-[1600px] px-4 py-24 sm:px-6"
      >
        <HeroCopy
          eyebrow={dict.hero.eyebrow}
          wordmark={dict.brand.shortName}
          lines={[dict.hero.titleLine1, dict.hero.titleLine2]}
          storyHref={sectionHref(locale, "story")}
          storyLabel={dict.story.readStory}
          reserveHref={sectionHref(locale, "reservations")}
          reserveLabel={dict.hero.reserveTable}
        />
      </KnifeCut>
    </section>
  );
}
