import type { LocalizedText } from "./types";

/**
 * The single image registry.
 *
 * The brand supplied four photographs. Every other image the design calls for
 * is declared here as a `slot` — a designed, brand-coloured placeholder that
 * states what belongs there.
 *
 * Filling a slot with real photography is a one-line change in this file:
 * flip `kind` from `"slot"` to `"real"` and add `src` + `alt`. No component
 * anywhere needs to be touched, because every consumer renders through
 * `<BrandImage>`.
 */

export type ImageTone = "green" | "black" | "cream";

export type ImageEntry =
  | {
      kind: "real";
      src: string;
      alt: LocalizedText;
      /** Intrinsic aspect ratio, used to reserve layout space. */
      width: number;
      height: number;
    }
  | {
      kind: "slot";
      /** Rendered inside the placeholder, e.g. `[IMAGE — THE FIRE]`. */
      label: LocalizedText;
      tone: ImageTone;
      width: number;
      height: number;
    };

function slot(
  en: string,
  ar: string,
  tone: ImageTone,
  width: number,
  height: number,
): ImageEntry {
  return { kind: "slot", label: { en, ar }, tone, width, height };
}

export const images = {
  /* ---- Real photography, from the brand's own assets ------------------- */

  heroSauce: {
    kind: "real",
    src: "/brand/real-sauce.jpg",
    alt: {
      en: "Café de Paris butter sauce being spooned over sliced entrecôte beside a plate of frites",
      ar: "صلصة زبدة كافيه دو باريس تُسكب فوق شرائح الأنتروكوت إلى جانب طبق من البطاطس المقلية",
    },
    width: 2560,
    height: 1703,
  },

  storyHeritage: {
    kind: "real",
    src: "/brand/story-heritage.jpg",
    alt: {
      en: "A handwritten Café de Paris recipe dated Genève 1930, beside a copper pan of sauce, fresh herbs and a lit candle",
      ar: "وصفة كافيه دو باريس مكتوبة بخط اليد ومؤرّخة جنيف ١٩٣٠، بجانب قِدر نحاسي وأعشاب طازجة وشمعة مضاءة",
    },
    width: 896,
    height: 1200,
  },

  diningMural: {
    kind: "real",
    src: "/brand/brand-mural.jpg",
    alt: {
      en: "The dining room, with an Art Nouveau mural above banquette seating and a fringed chandelier overhead",
      ar: "الصالة الرئيسية، وتعلوها جدارية بأسلوب الآرت نوفو فوق المقاعد الوثيرة وثريا مزيّنة بالشراريب",
    },
    width: 1080,
    height: 1440,
  },

  diningSconces: {
    kind: "real",
    src: "/brand/brand-sconces.jpg",
    alt: {
      en: "Warm wall sconces lighting the dining room after service begins",
      ar: "إضاءة جدارية دافئة تنير الصالة بعد بدء الخدمة",
    },
    width: 1080,
    height: 1440,
  },

  /* ---- Slots awaiting photography -------------------------------------- */

  heroPortrait: slot("Hero — steak on the fire", "الصورة الرئيسية — اللحم على النار", "black", 1200, 1600),

  signatureEntrecote: slot("The entrecôte", "الأنتروكوت", "green", 1200, 1500),
  signatureFrites: slot("The frites", "البطاطس المقلية", "black", 1200, 900),
  signatureSauceBoat: slot("The sauce, poured", "الصلصة أثناء السكب", "green", 1200, 900),

  fireCut: slot("The cut", "القطع", "black", 1600, 1000),
  fireFlame: slot("The fire", "النار", "black", 1600, 1000),
  fireSauce: slot("The sauce", "الصلصة", "green", 1600, 1000),
  firePlate: slot("The plate", "الطبق", "cream", 1600, 1000),

  experiencePrivate: slot("Private dining", "الجلسات الخاصة", "green", 1600, 1100),
  experienceDinner: slot("The perfect dinner", "العشاء المثالي", "black", 1600, 1100),
  experienceGroup: slot("Group dining", "جلسات المجموعات", "cream", 1600, 1100),

  btsFire: slot("Fire", "النار", "black", 900, 1200),
  btsSteak: slot("Steak", "اللحم", "green", 1200, 900),
  btsSauce: slot("Sauce", "الصلصة", "cream", 900, 1200),
  btsPlating: slot("Plating", "التقديم", "black", 1200, 900),
  btsDiningRoom: slot("Dining room", "الصالة", "green", 1400, 900),
  btsTable: slot("Table", "الطاولة", "cream", 900, 1200),

  galleryOne: slot("Steak", "اللحم", "black", 900, 1100),
  galleryTwo: slot("Sauce", "الصلصة", "green", 900, 700),
  galleryThree: slot("Frites", "البطاطس", "cream", 900, 900),
  galleryFour: slot("Interior", "الديكور الداخلي", "green", 900, 1200),
  galleryFive: slot("The table", "الطاولة", "black", 900, 800),
  gallerySix: slot("Atmosphere", "الأجواء", "cream", 900, 1000),

  locationMap: slot("Map", "الخريطة", "green", 1200, 800),
  menuCategory: slot("Menu", "القائمة", "black", 1000, 1250),
} as const satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

export function getImage(key: ImageKey): ImageEntry {
  return images[key];
}
