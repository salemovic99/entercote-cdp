"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import { dir, directionSign, type Direction, type Locale } from "@/i18n/config";

type LocaleContextValue = {
  locale: Locale;
  direction: Direction;
  /** +1 in LTR, -1 in RTL. Multiply every horizontal motion offset by this. */
  sign: 1 | -1;
  isRtl: boolean;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * Makes the active locale available to client components without prop-drilling
 * it through every section. Server components already receive `locale` as a
 * route param and should keep using that directly.
 */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      direction: dir(locale),
      sign: directionSign(locale),
      isRtl: dir(locale) === "rtl",
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocaleContext must be used inside <LocaleProvider>");
  }
  return context;
}
