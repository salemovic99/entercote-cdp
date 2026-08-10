import Image from "next/image";

import { getImage, type ImageEntry, type ImageKey, type ImageTone } from "@/data/images";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type BrandImageProps = {
  imageKey: ImageKey;
  locale: Locale;
  className?: string;
  /** Responsive `sizes` hint. Always pass a real one for full-bleed images. */
  sizes?: string;
  priority?: boolean;
  /** Applied to the `<img>` itself, e.g. `object-cover`. */
  imageClassName?: string;
  /**
   * Sizes the frame from the entry's own proportions instead of an aspect
   * utility on the parent. Required wherever the layout gives the frame no
   * height of its own — the masonry gallery's CSS columns, for instance —
   * because the underlying `fill` image has nothing to fill otherwise.
   */
  intrinsicRatio?: boolean;
};

/**
 * Placeholder grounds. The registry's `tone` values predate the brutalist
 * retheme, so they are mapped here rather than renamed across every entry:
 * `green` becomes the bordeaux accent panel, `black` stays black, `cream`
 * becomes the off-white nested panel.
 */
const toneStyles: Record<ImageTone, { surface: string; ink: string; rule: string }> = {
  green: { surface: "bg-accent", ink: "text-accent-ink", rule: "border-paper/60" },
  black: { surface: "bg-ink", ink: "text-paper", rule: "border-paper/50" },
  cream: { surface: "bg-paper-2", ink: "text-ink", rule: "border-ink" },
};

/**
 * Renders an image slot from the registry.
 *
 * A `real` entry renders through `next/image` with per-locale alt text. A
 * `slot` entry renders `<BrandImageSlot>` instead — a designed placeholder, not
 * a grey box, so an unfinished page still looks like the brand.
 *
 * This is a server component; nothing here needs interactivity.
 */
export function BrandImage({
  imageKey,
  locale,
  className,
  sizes = "100vw",
  priority = false,
  imageClassName,
  intrinsicRatio = false,
}: BrandImageProps) {
  const entry = getImage(imageKey);
  const ratioStyle = intrinsicRatio ? { aspectRatio: `${entry.width} / ${entry.height}` } : undefined;

  if (entry.kind === "slot") {
    return (
      <BrandImageSlot entry={entry} locale={locale} className={className} style={ratioStyle} />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)} style={ratioStyle}>
      <Image
        src={entry.src}
        alt={entry.alt[locale]}
        fill
        sizes={sizes}
        priority={priority}
        // Everything below the fold defers; the hero opts in via `priority`.
        loading={priority ? undefined : "lazy"}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}

/**
 * The placeholder: a solid brand ground, the CdP monogram, and a mono label
 * naming the photograph that belongs here.
 */
function BrandImageSlot({
  entry,
  locale,
  className,
  style,
}: {
  entry: Extract<ImageEntry, { kind: "slot" }>;
  locale: Locale;
  className?: string;
  style?: React.CSSProperties;
}) {
  const tone = toneStyles[entry.tone];
  const label = entry.label[locale];

  return (
    <div
      className={cn("relative overflow-hidden", tone.surface, className)}
      style={style}
      // Announced as an image placeholder rather than silently skipped, so the
      // page structure still makes sense to a screen reader.
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative mark, fixed tiny size, no optimization needed */}
        <img
          src={entry.tone === "cream" ? "/brand/symbol-black.png" : "/brand/symbol-white.png"}
          alt=""
          aria-hidden="true"
          width={300}
          height={376}
          className="h-10 w-auto opacity-70"
        />
        <span className={cn("u-meta border-2 px-3 py-1.5 text-center", tone.ink, tone.rule)}>
          {label}
        </span>
      </div>
    </div>
  );
}
