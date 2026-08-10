import type { ImageKey } from "./images";
import type { LocalizedText } from "./types";

/**
 * The menu model.
 *
 * CONTENT RULE (§35): the real menu is not available, so only dishes the brand
 * itself evidences are named — the entrecôte, the Café de Paris sauce and the
 * frites, all three documented in the brand's own photography and logotype.
 * Every other entry is an explicit `[DISH NAME]` placeholder, and every price
 * is `[PRICE]`. Nothing here asserts a fact about the restaurant that the
 * brand did not supply.
 *
 * To load the real menu, replace the `name`/`description`/`price` values in
 * this file. No component reads anything else.
 */

export const menuCategories = [
  "entrecote",
  "starters",
  "steaks",
  "sides",
  "sauces",
  "desserts",
  "drinks",
] as const;

export type CategoryId = (typeof menuCategories)[number];

export type MenuCategory = {
  id: CategoryId;
  name: LocalizedText;
  /** Short editorial line under the category heading. */
  caption: LocalizedText;
};

export type Dish = {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: CategoryId;
  /** A display string, not a number — it is a placeholder until real data lands. */
  price: LocalizedText;
  image: ImageKey;
  featured?: boolean;
};

export const categories: readonly MenuCategory[] = [
  {
    id: "entrecote",
    name: { en: "Entrecôte", ar: "الأنتروكوت" },
    caption: { en: "The reason for the room.", ar: "سببُ وجود المكان." },
  },
  {
    id: "starters",
    name: { en: "Starters", ar: "المقبّلات" },
    caption: { en: "Kept short, on purpose.", ar: "قصيرةٌ عن قصد." },
  },
  {
    id: "steaks",
    name: { en: "Steaks", ar: "شرائح اللحم" },
    caption: { en: "Cuts beyond the signature.", ar: "قطعٌ إلى جانب الطبق المميّز." },
  },
  {
    id: "sides",
    name: { en: "Sides", ar: "الأطباق الجانبية" },
    caption: { en: "The frites come first.", ar: "البطاطس المقلية أوّلاً." },
  },
  {
    id: "sauces",
    name: { en: "Sauces", ar: "الصلصات" },
    caption: { en: "One matters more than the rest.", ar: "واحدةٌ تفوق البقيّة." },
  },
  {
    id: "desserts",
    name: { en: "Desserts", ar: "الحلويات" },
    caption: { en: "After the second serving.", ar: "بعد التقديمة الثانية." },
  },
  {
    id: "drinks",
    name: { en: "Drinks", ar: "المشروبات" },
    caption: { en: "To sit with the meal.", ar: "لترافق الوجبة." },
  },
] as const;

/** Placeholder price, rendered wherever a real price is not yet available. */
const price: LocalizedText = { en: "[PRICE]", ar: "[السعر]" };

/** Builds a placeholder dish that reads as deliberately unfilled. */
function placeholderDish(
  id: string,
  category: CategoryId,
  index: number,
  image: ImageKey,
): Dish {
  const n = String(index).padStart(2, "0");
  return {
    id,
    category,
    name: { en: `[DISH NAME ${n}]`, ar: `[اسم الطبق ${n}]` },
    description: { en: "[DESCRIPTION]", ar: "[الوصف]" },
    price,
    image,
  };
}

export const dishes: readonly Dish[] = [
  /* ---- Brand-evidenced items ------------------------------------------- */
  {
    id: "entrecote-signature",
    category: "entrecote",
    name: { en: "Entrecôte", ar: "أنتروكوت" },
    description: {
      en: "The signature cut, carved thin and served in two servings with the house sauce and frites.",
      ar: "القطعة المميّزة، تُقطَّع رقيقة وتُقدَّم على مرحلتين مع صلصة البيت والبطاطس المقلية.",
    },
    price,
    image: "signatureEntrecote",
    featured: true,
  },
  {
    id: "cafe-de-paris-sauce",
    category: "sauces",
    name: { en: "Café de Paris sauce", ar: "صلصة كافيه دو باريس" },
    description: {
      en: "The house butter sauce, from Genève, 1930. Poured at the table.",
      ar: "صلصة الزبدة الخاصة بالبيت، من جنيف عام ١٩٣٠. تُسكب على الطاولة.",
    },
    price,
    image: "signatureSauceBoat",
    featured: true,
  },
  {
    id: "frites",
    category: "sides",
    name: { en: "Frites", ar: "البطاطس المقلية" },
    description: {
      en: "Cut fine, fried twice, refilled without asking.",
      ar: "تُقطَّع رفيعة، وتُقلى مرّتين، وتُجدَّد دون طلب.",
    },
    price,
    image: "signatureFrites",
    featured: true,
  },

  /* ---- Awaiting the real menu ------------------------------------------ */
  placeholderDish("starter-01", "starters", 1, "menuCategory"),
  placeholderDish("starter-02", "starters", 2, "menuCategory"),
  placeholderDish("starter-03", "starters", 3, "menuCategory"),

  placeholderDish("steak-01", "steaks", 1, "menuCategory"),
  placeholderDish("steak-02", "steaks", 2, "menuCategory"),
  placeholderDish("steak-03", "steaks", 3, "menuCategory"),

  placeholderDish("side-01", "sides", 1, "menuCategory"),
  placeholderDish("side-02", "sides", 2, "menuCategory"),

  placeholderDish("sauce-01", "sauces", 1, "menuCategory"),
  placeholderDish("sauce-02", "sauces", 2, "menuCategory"),

  placeholderDish("dessert-01", "desserts", 1, "menuCategory"),
  placeholderDish("dessert-02", "desserts", 2, "menuCategory"),
  placeholderDish("dessert-03", "desserts", 3, "menuCategory"),

  placeholderDish("drink-01", "drinks", 1, "menuCategory"),
  placeholderDish("drink-02", "drinks", 2, "menuCategory"),
] as const;

export function dishesByCategory(category: CategoryId): Dish[] {
  return dishes.filter((dish) => dish.category === category);
}

export const featuredDishes: readonly Dish[] = dishes.filter((dish) => dish.featured);
