import type { Dictionary } from "@/i18n/dictionaries";
import type { SectionKey } from "@/i18n/routing";

/**
 * The navigation model.
 *
 * Labels are resolved from the dictionary rather than stored here, so the nav
 * and the rest of the site can never disagree about what a section is called.
 */

export type NavItem = {
  key: SectionKey;
  label: (dict: Dictionary) => string;
};

export const primaryNav: readonly NavItem[] = [
  { key: "menu", label: (d) => d.nav.menu },
  { key: "experience", label: (d) => d.nav.experience },
  { key: "story", label: (d) => d.nav.story },
  { key: "locations", label: (d) => d.nav.locations },
] as const;

export const footerNav: readonly NavItem[] = [
  ...primaryNav,
  { key: "reservations", label: (d) => d.nav.reservations },
] as const;

export type SocialLink = {
  id: string;
  label: (dict: Dictionary) => string;
  /** Replace with the brand's real profile URLs. */
  href: string;
};

export const socialLinks: readonly SocialLink[] = [
  { id: "instagram", label: (d) => d.footer.instagram, href: "#" },
  { id: "tiktok", label: (d) => d.footer.tiktok, href: "#" },
] as const;
