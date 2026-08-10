import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Shared section shell.
 *
 * The page ground is white throughout — depth comes from stroke weight and
 * inversion, not from alternating background colours. `tone="ink"` is the one
 * exception, reserved for the few full-bleed black panels the reference uses
 * as punctuation.
 */

export type SectionTone = "paper" | "ink";

const toneStyles: Record<SectionTone, string> = {
  paper: "bg-paper text-body",
  ink: "bg-ink text-paper",
};

export function Section({
  children,
  tone = "paper",
  className,
  id,
  bleed = false,
  labelledBy,
}: {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  /** Anchor target. Nav links scroll here. */
  id?: string;
  /** Skips the inner max-width container, for full-bleed compositions. */
  bleed?: boolean;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative scroll-mt-40", toneStyles[tone], className)}
    >
      {bleed ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6">{children}</div>
      )}
    </section>
  );
}

/**
 * A filled header bar above a panel group — the reference's `1. DETAILS` /
 * `2. SUMMARY` device. `accent` fills the bar with Brunswick Green rather
 * than black, marking the one bar per screen that carries emphasis.
 */
export function SectionBar({
  index,
  children,
  accent = false,
  className,
  id,
}: {
  index?: string;
  children: ReactNode;
  accent?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "u-bar flex items-center gap-3 px-5 py-3.5 text-lg sm:text-xl",
        accent && "u-bar-green",
        className,
      )}
    >
      {index && <span className="u-numeral font-mono text-sm font-normal">{index}</span>}
      {children}
    </h2>
  );
}

/** Mono eyebrow above a headline. */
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
    <p className={cn("u-meta flex items-center gap-3 text-green", className)}>
      {index && <span className="u-numeral">{index}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-green" />
      <span>{children}</span>
    </p>
  );
}
