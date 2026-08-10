import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Shared section shell.
 *
 * The page walks a deliberate background sequence — white → cream → green →
 * black → white — and `tone` is how each section declares its place in it.
 * Ink colours are set here so no section has to remember which text colour
 * survives on which ground.
 */

export type SectionTone = "white" | "cream" | "green" | "black";

const toneStyles: Record<SectionTone, string> = {
  white: "bg-white text-ink",
  cream: "bg-gold-100 text-ink",
  green: "bg-green text-white",
  black: "bg-black text-white",
};

export function Section({
  children,
  tone = "white",
  className,
  id,
  bleed = false,
  labelledBy,
}: {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  id?: string;
  /** Skips the inner max-width container, for full-bleed compositions. */
  bleed?: boolean;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative", toneStyles[tone], className)}
    >
      {bleed ? children : <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">{children}</div>}
    </section>
  );
}

/**
 * The gold eyebrow + numeral pairing used above every section headline.
 * The numeral is the brand's editorial index, set in the mono face.
 */
export function SectionEyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("flex items-center gap-4", className)}>
      {index && <span className="u-meta u-numeral text-gold">{index}</span>}
      <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
      <span className="u-eyebrow">{children}</span>
    </p>
  );
}
