import { Section } from "@/components/layout/section";
import { SectionReveal } from "@/components/motion";
import { BrandImage } from "@/components/ui/brand-image";
import { locations } from "@/data/locations";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";

import { ReservationForm } from "./reservation-form";

/**
 * Reserve.
 *
 * A headline plate above the reference's split booking panel: `01 DETAILS`
 * beside a `02 SUMMARY` sidebar that tracks the form live. The form itself is
 * a client component; everything around it stays on the server.
 */
export function ReserveSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id={sectionId("reservations")} className="pb-16 sm:pb-24" labelledBy="reserve-heading">
      <SectionReveal>
        <div className="u-box u-block">
          <div className="border-b-3 border-ink p-8 sm:p-12">
            <p className="u-meta text-accent">{dict.finalCta.eyebrow}</p>
            <h2 id="reserve-heading" className="u-display mt-5 text-[clamp(2.25rem,7vw,5rem)] text-ink">
              {dict.finalCta.titleLine1}{" "}
              <span className="text-accent">{dict.finalCta.titleLine2}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {dict.finalCta.body}
            </p>
          </div>

          <ReservationForm branches={locations} locale={locale} dict={dict} />
        </div>
      </SectionReveal>

      <SectionReveal className="mt-6">
        <div className="u-box overflow-hidden">
          <BrandImage
            imageKey="diningMural"
            locale={locale}
            sizes="100vw"
            className="aspect-16/9 w-full sm:aspect-21/9"
            imageClassName="object-cover grayscale contrast-[1.1]"
          />
        </div>
      </SectionReveal>
    </Section>
  );
}
