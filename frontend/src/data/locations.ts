import type { ImageKey } from "./images";
import type { LocalizedText } from "./types";

/**
 * Locations.
 *
 * CONTENT RULE (§35): no branch, address, phone number or opening hours is
 * invented. Every operational field below is a bracketed placeholder, and a
 * location renders its `mapUrl` / `directionsUrl` affordances only once real
 * values replace `null`.
 */

export type Location = {
  id: string;
  /** A neutral label until real branch names are supplied. */
  name: LocalizedText;
  city: LocalizedText;
  address: LocalizedText;
  phone: LocalizedText;
  hours: LocalizedText;
  image: ImageKey;
  /** `null` until a real map link exists — the CTA is hidden while null. */
  mapUrl: string | null;
  directionsUrl: string | null;
};

export const locations: readonly Location[] = [
  {
    id: "location-01",
    name: { en: "[LOCATION 01]", ar: "[الفرع ٠١]" },
    city: { en: "[CITY]", ar: "[المدينة]" },
    address: { en: "[ADDRESS]", ar: "[العنوان]" },
    phone: { en: "[PHONE]", ar: "[الهاتف]" },
    hours: { en: "[OPENING HOURS]", ar: "[ساعات العمل]" },
    image: "locationMap",
    mapUrl: null,
    directionsUrl: null,
  },
  {
    id: "location-02",
    name: { en: "[LOCATION 02]", ar: "[الفرع ٠٢]" },
    city: { en: "[CITY]", ar: "[المدينة]" },
    address: { en: "[ADDRESS]", ar: "[العنوان]" },
    phone: { en: "[PHONE]", ar: "[الهاتف]" },
    hours: { en: "[OPENING HOURS]", ar: "[ساعات العمل]" },
    image: "locationMap",
    mapUrl: null,
    directionsUrl: null,
  },
] as const;
