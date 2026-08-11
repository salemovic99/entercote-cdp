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

  /** The hero. The whole formula in one frame — steak, sauce, frites, salad —
   *  downscaled from the brand's 6048px original, which is far more pixels
   *  than the cell ever renders. */
  heroFormula: {
    kind: "real",
    src: "/brand/hero-formula.jpg",
    alt: {
      en: "The full Entrecôte table: sliced grilled entrecôte under Café de Paris sauce on a silver warming platter, with frites, a green salad, bread and butter set on monogrammed linen",
      ar: "طاولة أنتروكوت كاملة: شرائح أنتروكوت مشوية تحت صلصة كافيه دو باريس على طبق فضّي مُدفّأ، إلى جانبها البطاطس المقلية وسلطة خضراء وخبز وزبدة على مفرش موشّى بشعار المطعم",
    },
    width: 2400,
    height: 1596,
  },

  /** The tight macro crop of the cut, taken from the same original. */
  heroCut: {
    kind: "real",
    src: "/brand/steak-macro.jpg",
    alt: {
      en: "Extreme close-up of a grilled entrecôte, sliced and fanned across Café de Paris sauce, the grill marks filling the frame",
      ar: "لقطة قريبة جدًّا لشريحة أنتروكوت مشوية ومقطّعة فوق صلصة كافيه دو باريس، تملأ آثار الشواء إطار الصورة",
    },
    width: 2400,
    height: 1350,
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

  /* ---- The room ---------------------------------------------------------
     Both are the brand's own frames with the burned-in logo lockup trimmed
     off the bottom. The gold wordmark already sits in the fixed header, so
     repeating the full lockup inside the photography read as watermarking.
     The uncropped originals stay registered below. */

  roomMural: {
    kind: "real",
    src: "/brand/room-mural.jpg",
    alt: {
      en: "The dining room, with an Art Nouveau mural of two mirrored figures above the banquettes and a fringed chandelier overhead",
      ar: "الصالة الرئيسية، وتعلوها جدارية بأسلوب الآرت نوفو تصوّر شخصيتين متقابلتين فوق المقاعد الوثيرة، وثريا مزيّنة بالشراريب",
    },
    width: 1080,
    height: 1240,
  },

  roomSconces: {
    kind: "real",
    src: "/brand/room-sconces.jpg",
    alt: {
      en: "Wrought-iron wall sconces with opal glass globes lighting the panelled dining room after service begins",
      ar: "إضاءة جدارية من الحديد المشغول بكرات زجاجية بيضاء تنير الصالة المكسوّة بالخشب بعد بدء الخدمة",
    },
    width: 1080,
    height: 1240,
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

  signatureSauceBoat: slot("The sauce, poured", "الصلصة أثناء السكب", "green", 1200, 900),

  fireCut: slot("The cut", "القطع", "black", 1600, 1000),
  fireFlame: slot("The fire", "النار", "black", 1600, 1000),
  fireSauce: slot("The sauce", "الصلصة", "green", 1600, 1000),
  firePlate: slot("The plate", "الطبق", "cream", 1600, 1000),

} as const satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

export function getImage(key: ImageKey): ImageEntry {
  return images[key];
}
