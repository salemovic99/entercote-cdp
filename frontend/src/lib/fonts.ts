import {
  Hanken_Grotesk,
  IBM_Plex_Sans_Arabic,
  Inter,
  JetBrains_Mono,
  Noto_Kufi_Arabic,
} from "next/font/google";

/**
 * The type system, per the Brutalist Edition design spec.
 *
 * Latin:
 *  - Hanken Grotesk 700–900 — headlines, uppercase, tight tracking.
 *  - Inter — prose and descriptions.
 *  - JetBrains Mono — every label, price, index and metric.
 *
 * Arabic:
 *  - Noto Kufi Arabic — display. Its geometric weight is the closest Arabic
 *    counterpart to Hanken Grotesk's blunt display voice.
 *  - IBM Plex Sans Arabic — body and UI.
 *
 * Arabic never sets in the Latin faces, and never in the mono face — see the
 * `:lang(ar)` rules in `globals.css`.
 */

export const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-hanken",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
  hankenGrotesk.variable,
  inter.variable,
  jetbrainsMono.variable,
  plexArabic.variable,
  kufiArabic.variable,
].join(" ");
