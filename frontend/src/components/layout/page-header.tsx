import { SectionEyebrow } from "@/components/layout/section";
import { SectionReveal, TextReveal } from "@/components/motion";

/**
 * Masthead for the inner routes.
 *
 * Green ground under the fixed header, so the header's own scrolled state has
 * a matching ground to sit on from the first frame rather than starting
 * transparent over nothing.
 */
export function PageHeader({
  eyebrow,
  lines,
  intro,
  index,
}: {
  eyebrow: string;
  lines: readonly string[];
  intro?: string;
  index?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-green text-white">
      <div aria-hidden="true" className="u-lattice absolute inset-0 -z-10 opacity-[0.06]" />

      <div className="mx-auto w-full max-w-[1600px] px-5 pb-20 pt-40 sm:px-8 sm:pb-24 sm:pt-48">
        <SectionReveal>
          <SectionEyebrow index={index}>{eyebrow}</SectionEyebrow>
        </SectionReveal>

        <TextReveal
          as="h1"
          lines={lines}
          className="u-display mt-7"
          lineClassName="text-[clamp(2.5rem,8vw,6.5rem)]"
        />

        {intro && (
          <SectionReveal delay={0.1}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-gold-200 sm:text-lg">
              {intro}
            </p>
          </SectionReveal>
        )}
      </div>
    </header>
  );
}
