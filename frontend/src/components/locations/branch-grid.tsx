"use client";

import { ArrowLeft, ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Location } from "@/data/locations";
import { useDirection } from "@/hooks/useDirection";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type BranchGridProps = {
  branches: readonly Location[];
  locale: Locale;
  dict: Dictionary;
};

/**
 * Branch panels: a swipeable rail on small screens, a 2×2 tiled grid from `lg`.
 *
 * One list serves both. Below `lg` it is a scroll-snap rail — native momentum
 * and swipe physics rather than a JS-driven carousel — with prev/next controls
 * and dot indicators driven from the rail's own scroll position. At `lg` the
 * snapping and overflow are dropped and the same list becomes the grid.
 */
export function BranchGrid({ branches, locale, dict }: BranchGridProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const { isRtl } = useDirection();

  // Derive the active card from the rail's scroll offset. Reading it back from
  // the DOM rather than tracking it in state keeps the dots correct however the
  // rail was moved — button, swipe, keyboard or trackpad.
  const syncActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const width = rail.clientWidth;
    if (width === 0) return;
    // `scrollLeft` runs negative in RTL in most engines; the magnitude is what
    // matters for the index either way.
    const index = Math.round(Math.abs(rail.scrollLeft) / width);
    setActive(Math.min(branches.length - 1, Math.max(0, index)));
  }, [branches.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    syncActive();
    rail.addEventListener("scroll", syncActive, { passive: true });
    return () => rail.removeEventListener("scroll", syncActive);
  }, [syncActive]);

  const scrollTo = useCallback(
    (index: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const clamped = Math.min(branches.length - 1, Math.max(0, index));
      rail.scrollTo({
        left: clamped * rail.clientWidth * (isRtl ? -1 : 1),
        behavior: "smooth",
      });
    },
    [branches.length, isRtl],
  );

  // Arrows point along the reading direction: "previous" is toward the start
  // edge, which is left in English and right in Arabic.
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <>
      <ul
        ref={railRef}
        className={cn(
          "no-scrollbar flex snap-x snap-mandatory overflow-x-auto",
          // From lg the rail stops being a rail and becomes the tiled grid.
          "lg:grid lg:snap-none lg:grid-cols-2 lg:overflow-visible",
        )}
      >
        {branches.map((branch, index) => (
          <li
            key={branch.id}
            className={cn(
              "w-full shrink-0 snap-start border-b-3 border-ink",
              // Shared edges in the grid: the end rule only on the first column.
              "lg:w-auto lg:shrink lg:nth-[odd]:border-e-3",
            )}
          >
            <BranchPanel branch={branch} index={index} locale={locale} dict={dict} />
          </li>
        ))}
      </ul>

      {/* Rail controls. Hidden once the rail becomes a grid, and hidden from
          assistive technology there too — the panels are all on screen. */}
      <div className="flex items-center justify-between gap-4 p-5 lg:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo(active - 1)}
            disabled={active === 0}
            className={cn(
              "inline-flex size-11 items-center justify-center border-3 border-ink bg-paper text-ink",
              "transition-colors duration-150 hover:bg-ink hover:text-paper",
              "focus-visible:bg-ink focus-visible:text-paper",
              "disabled:pointer-events-none disabled:opacity-35",
            )}
          >
            <PrevIcon size={18} strokeWidth={2.5} aria-hidden="true" />
            <span className="sr-only">{dict.locations.prevBranch}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo(active + 1)}
            disabled={active === branches.length - 1}
            className={cn(
              "inline-flex size-11 items-center justify-center border-3 border-ink bg-paper text-ink",
              "transition-colors duration-150 hover:bg-ink hover:text-paper",
              "focus-visible:bg-ink focus-visible:text-paper",
              "disabled:pointer-events-none disabled:opacity-35",
            )}
          >
            <NextIcon size={18} strokeWidth={2.5} aria-hidden="true" />
            <span className="sr-only">{dict.locations.nextBranch}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {branches.map((branch, index) => (
            <button
              key={branch.id}
              type="button"
              onClick={() => scrollTo(index)}
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "size-3 border-2 border-ink transition-colors duration-150",
                index === active ? "bg-accent" : "bg-paper hover:bg-ink",
              )}
            >
              <span className="sr-only">
                {dict.locations.goToBranch.replace("{number}", String(index + 1))}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function BranchPanel({
  branch,
  index,
  locale,
  dict,
}: {
  branch: Location;
  index: number;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <article className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4 p-6 sm:p-7">
        <div>
          <span className="u-meta u-numeral text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="u-headline mt-2 text-2xl text-ink sm:text-3xl">{branch.name[locale]}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            {branch.description[locale]}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="u-chip text-ink">{branch.city[locale]}</span>
          <span className="u-chip u-numeral border-accent text-accent">{branch.year}</span>
        </div>
      </div>

      <dl className="mt-auto border-t-3 border-ink">
        <DetailRow icon={MapPin} label={dict.locations.address} value={branch.address[locale]} />
        <DetailRow icon={Clock} label={dict.locations.hours} value={branch.hours[locale]} />
        <DetailRow icon={Phone} label={dict.locations.phone} value={branch.phone[locale]} last />
      </dl>

      <div className="flex flex-wrap gap-3 border-t-3 border-ink p-6 sm:p-7">
        <Button asChild variant="accent" size="sm">
          <a href={`#${sectionId("reservations")}`}>{dict.locations.visitBranch}</a>
        </Button>

        {/* Rendered only once a real link exists. */}
        {branch.directionsUrl && (
          <Button asChild variant="outline" size="sm">
            <a href={branch.directionsUrl} target="_blank" rel="noreferrer noopener">
              <Navigation size={14} strokeWidth={2} aria-hidden="true" />
              {dict.locations.directions}
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  last = false,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 px-6 py-3.5 sm:px-7",
        !last && "border-b border-ink",
      )}
    >
      <dt className="u-meta-sm flex items-center gap-2.5 text-muted">
        <Icon size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-accent" />
        {label}
      </dt>
      <dd className="u-meta text-ink">{value}</dd>
    </div>
  );
}
