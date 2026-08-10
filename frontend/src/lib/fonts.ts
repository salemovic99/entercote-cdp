import {
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Montserrat,
  Noto_Kufi_Arabic,
} from "next/font/google";

/**
 * The type system.
 *
 * Latin:
 *  - Cormorant Garamond — cinematic display headlines ONLY.
 *  - Montserrat — the brand voice. Stands in for Gotham (the licensed brand
 *    face, which is not freely embeddable); swap here for licensed Gotham
 *    webfonts in production and nothing else needs to change.
 *  - JetBrains Mono — technical metadata only: index numerals, prices, hours.
 *
 * Arabic:
 *  - IBM Plex Sans Arabic — body and UI.
 *  - Noto Kufi Arabic — display headlines.
 *
 * Arabic never sets in the Latin faces, and never in the mono face — see the
 * `:lang(ar)` rules in `globals.css`.
 */

export const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const kufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-kufi-arabic",
  display: "swap",
});

/** Every font variable, for the `<html>` element. */
export const fontVariables = [
  montserrat.variable,
  cormorant.variable,
  jetbrainsMono.variable,
  plexArabic.variable,
  kufiArabic.variable,
].join(" ");
