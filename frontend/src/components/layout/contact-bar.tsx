import { Phone } from "lucide-react";

import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/ui/brand-icons";
import { unifiedPhone } from "@/data/contact";
import { socialLinks, type SocialIcon } from "@/data/navigation";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The strip above the header: the unified number, then the social marks.
 *
 * Black ground, centred as one group, and part of the same fixed stack as the
 * header — see `SiteHeader`, which owns the sticky wrapper so the two never
 * drift apart or need separate scroll offsets.
 *
 * The number is a real `tel:` link with its digits pinned to LTR: an Arabic
 * page would otherwise render the group in the wrong order.
 */

const socialIcons: Record<SocialIcon, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
};

export function ContactBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="border-b-3 border-ink bg-ink">
      <div className="mx-auto flex h-10 w-full max-w-[1600px] items-center justify-center gap-4 px-4 sm:gap-5 sm:px-6">
        <a
          href={`tel:${unifiedPhone.dial}`}
          className="inline-flex items-center gap-2.5 text-paper transition-colors duration-150 hover:text-gold focus-visible:text-gold"
        >
          <Phone size={14} strokeWidth={2.5} aria-hidden="true" className="shrink-0" />
          <span className="u-meta-sm hidden sm:inline">{dict.nav.call}</span>
          <span dir="ltr" className="u-meta u-numeral tracking-[0.08em]">
            {unifiedPhone.display}
          </span>
        </a>

        <span aria-hidden="true" className="h-4 w-px shrink-0 bg-paper/30" />

        <nav aria-label={dict.footer.social} className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const Icon = socialIcons[social.icon];

            return (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex size-7 items-center justify-center text-paper transition-colors duration-150 hover:text-gold focus-visible:text-gold"
              >
                <Icon size={15} />
                <span className="sr-only">{social.label(dict)}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
