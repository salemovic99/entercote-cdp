import { Phone } from "lucide-react";

import { unifiedPhone } from "@/data/contact";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The unified-number bar that sits above the header.
 *
 * Black ground, centred, and part of the same fixed stack as the header — see
 * `SiteHeader`, which owns the sticky wrapper so the two never drift apart or
 * need separate scroll offsets.
 *
 * The number is a real `tel:` link, and its digits are pinned to LTR: an Arabic
 * page would otherwise render the group in the wrong order.
 */
export function ContactBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="border-b-3 border-ink bg-ink">
      <div className="mx-auto flex h-10 w-full max-w-[1600px] items-center justify-center px-4 sm:px-6">
        <a
          href={`tel:${unifiedPhone.dial}`}
          className="group inline-flex items-center gap-2.5 text-paper transition-colors duration-150 hover:text-accent-soft focus-visible:text-accent-soft"
        >
          <Phone size={14} strokeWidth={2.5} aria-hidden="true" className="shrink-0" />
          <span className="u-meta-sm">{dict.nav.call}</span>
          <span aria-hidden="true" className="u-meta-sm text-paper/40">
            {"//"}
          </span>
          <span dir="ltr" className="u-meta u-numeral tracking-[0.08em]">
            {unifiedPhone.display}
          </span>
        </a>
      </div>
    </div>
  );
}
