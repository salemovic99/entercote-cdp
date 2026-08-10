import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import ar from "./ar";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

/**
 * Dictionaries are plain modules, not dynamic imports — both locales are
 * statically generated, so there is nothing to defer and no request-time cost
 * to avoid. Server components call this directly.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
