import type { LocalizedText } from "./types";

/**
 * The branches.
 *
 * Names, opening years, cities and descriptions are real, supplied by the
 * brand. Addresses, phone numbers and opening hours were not, so they remain
 * bracketed placeholders — a location renders its directions affordance only
 * once `directionsUrl` holds a real value, because a dead link is worse than
 * an absent one.
 *
 * Order follows the order the brand supplied, not chronology.
 */

export type Location = {
  id: string;
  name: LocalizedText;
  /** Opening year. Rendered as the panel's index numeral. */
  year: string;
  city: LocalizedText;
  description: LocalizedText;
  address: LocalizedText;
  phone: LocalizedText;
  hours: LocalizedText;
  /** `null` until a real link exists — the CTA is hidden while null. */
  mapUrl: string | null;
  directionsUrl: string | null;
};

/** Not yet supplied by the brand. */
const pendingAddress: LocalizedText = { en: "[ADDRESS]", ar: "[العنوان]" };
const pendingPhone: LocalizedText = { en: "[PHONE]", ar: "[الهاتف]" };
const pendingHours: LocalizedText = { en: "[OPENING HOURS]", ar: "[ساعات العمل]" };

const riyadh: LocalizedText = { en: "Riyadh", ar: "الرياض" };

export const locations: readonly Location[] = [
  {
    id: "lumiere",
    name: { en: "Entrecote Lumiere", ar: "أنتروكوت لوميير" },
    year: "2022",
    city: riyadh,
    description: {
      en: "Our second branch in Riyadh — considered one of the finest destinations in Lumiere Center. Opened in 2022, it stands as the largest Entrecôte Café de Paris branch in the world.",
      ar: "فرعنا الثاني في الرياض، ويُعدّ من أرقى الوجهات في مركز لوميير. افتُتح عام ٢٠٢٢، وهو أكبر فروع أنتروكوت كافيه دو باريس في العالم.",
    },
    address: pendingAddress,
    phone: pendingPhone,
    hours: pendingHours,
    mapUrl: null,
    directionsUrl: null,
  },
  {
    id: "faisaliah",
    name: { en: "Entrecote Faisaliah Tower", ar: "أنتروكوت برج الفيصلية" },
    year: "2005",
    city: riyadh,
    description: {
      en: "The first branch of Entrecôte Café de Paris, opened in Al Faisaliah Tower on the 21st floor with a charming view of Riyadh. Established in 2005, synonymous with elegance and excellence.",
      ar: "الفرع الأول لأنتروكوت كافيه دو باريس، افتُتح في برج الفيصلية بالدور الحادي والعشرين بإطلالة ساحرة على الرياض. تأسّس عام ٢٠٠٥، وصار عنواناً للأناقة والتميّز.",
    },
    address: pendingAddress,
    phone: pendingPhone,
    hours: pendingHours,
    mapUrl: null,
    directionsUrl: null,
  },
  {
    id: "laysen",
    name: { en: "Entrecote Laysen Valley", ar: "أنتروكوت ليسن فالي" },
    year: "2023",
    city: riyadh,
    description: {
      en: "Located in the heart of the capital, our third branch at Laysen Valley opened in 2023 and has become a symbol of sophistication and elegance in Riyadh.",
      ar: "في قلب العاصمة، افتُتح فرعنا الثالث في ليسن فالي عام ٢٠٢٣، وأصبح رمزاً للرقيّ والأناقة في الرياض.",
    },
    address: pendingAddress,
    phone: pendingPhone,
    hours: pendingHours,
    mapUrl: null,
    directionsUrl: null,
  },
  {
    id: "alula",
    name: { en: "Entrecote Al Ula — Old Town", ar: "أنتروكوت العلا — البلدة القديمة" },
    year: "2023",
    city: { en: "AlUla", ar: "العلا" },
    description: {
      en: "One of the top tourist destinations in the enchanting AlUla region, nestled in the heart of breathtaking mountain and desert landscapes surrounded by historical landmarks.",
      ar: "من أبرز الوجهات السياحية في محافظة العلا الساحرة، يقع في قلب مشاهد جبلية وصحراوية خلّابة تحيط بها المعالم التاريخية.",
    },
    address: pendingAddress,
    phone: pendingPhone,
    hours: pendingHours,
    mapUrl: null,
    directionsUrl: null,
  },
] as const;
