"use client";

import { useLocaleContext } from "@/components/layout/locale-provider";
import type { Locale } from "@/i18n/config";

/** The active locale, inside client components. */
export function useLocale(): Locale {
  return useLocaleContext().locale;
}
