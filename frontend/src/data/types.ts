import type { Locale } from "@/i18n/config";

/**
 * A string that exists in every supported language.
 *
 * Content data uses this shape rather than dictionary keys, so a dish and its
 * translations live on one object and can never drift apart. Adding a locale
 * to `locales` makes every `LocalizedText` in the codebase a typecheck error
 * until it is filled in — which is the intended behaviour.
 */
export type LocalizedText = Record<Locale, string>;

/** Resolves a `LocalizedText` for the active locale. */
export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
