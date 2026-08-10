/**
 * English dictionary — the source of truth for the shape of every locale.
 *
 * `ar.ts` is typed `satisfies Dictionary`, so a key added here without an
 * Arabic counterpart is a typecheck failure rather than a silent English
 * string leaking into the Arabic site.
 *
 * CONTENT RULE: the only facts asserted here are ones the brand supplied
 * through its own assets — the names Entrecôte, Café de Paris and Chez
 * Boubier, the year 1930, Genève, and that the house sauce is the signature.
 * Everything else that would be a real-world claim (prices, addresses, phone
 * numbers, opening hours) is a bracketed placeholder token, ready to be
 * replaced with real data.
 */

const en = {
  brand: {
    name: "Entrecôte Café de Paris",
    shortName: "Entrecôte CDP",
    heritage: "Chez Boubier 1930",
    origin: "Genève",
  },

  nav: {
    menu: "Menu",
    experience: "Experience",
    story: "Story",
    locations: "Locations",
    reservations: "Reservations",
    reserve: "Reserve",
    reserveTable: "Reserve a table",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    skipToContent: "Skip to content",
    home: "Home",
  },

  language: {
    label: "Language",
    // Announced by the switcher. Deliberately written in the target language
    // so a screen reader pronounces it in the right script.
    switchTo: "التبديل إلى العربية",
    current: "Current language: English",
  },

  hero: {
    eyebrow: "Chez Boubier · Genève 1930",
    titleLine1: "The art",
    titleLine2: "of steak.",
    tagline: "One cut. One sauce. A dining experience worth remembering.",
    exploreMenu: "Explore menu",
    reserveTable: "Reserve a table",
    scroll: "Scroll",
  },

  ticker: {
    items: [
      "One signature cut",
      "The Café de Paris sauce",
      "Since 1930",
      "Frites, endlessly refilled",
      "Genève · Paris",
    ],
  },

  signature: {
    eyebrow: "The signature",
    titleLine1: "The steak takes",
    titleLine2: "center stage.",
    intro:
      "A single cut, carved thin and served in two acts, so the second arrives as hot as the first. The sauce is poured at the table. The frites never stop coming.",
    viewFullMenu: "View the full menu",
    priceLabel: "Price",
  },

  menuPreview: {
    eyebrow: "The menu",
    titleLine1: "Everything else",
    titleLine2: "is an accompaniment.",
    intro:
      "A short menu, held deliberately short. Each category exists to frame the entrecôte, never to compete with it.",
    viewCategory: "View category",
    openMenu: "Open the full menu",
  },

  sauce: {
    eyebrow: "The sauce",
    titleLine1: "The secret",
    titleLine2: "behind the steak.",
    body: "A butter sauce built in Genève in 1930 and carried, unchanged in intent, to every table since. It is the reason the plate arrives twice.",
    recipeNote: "Café de Paris · Genève, 1930",
    steps: [
      { index: "01", title: "The sauce", caption: "Warm butter, herbs, and a recipe kept close." },
      { index: "02", title: "The steak", caption: "Thin-carved entrecôte, seared and rested." },
      { index: "03", title: "The frites", caption: "Cut fine, fried twice, refilled without asking." },
      { index: "04", title: "The perfect bite", caption: "All three, at once, while it is still hot." },
    ],
  },

  fireToPlate: {
    eyebrow: "From fire to plate",
    title: "Four movements.",
    intro: "Nothing on the plate is improvised. Each stage exists to protect the one after it.",
    stages: [
      {
        index: "01",
        title: "The cut",
        body: "The entrecôte is trimmed and carved thin, so every slice carries the same edge of fat and the same weight of sauce.",
      },
      {
        index: "02",
        title: "The fire",
        body: "High heat, briefly. Long enough to build a crust, short enough that the centre never leaves its colour behind.",
      },
      {
        index: "03",
        title: "The sauce",
        body: "Butter, herbs, and the Café de Paris method — held at temperature, never boiled, poured only at the table.",
      },
      {
        index: "04",
        title: "The plate",
        body: "Served in two halves. The second waits over heat, so the last bite is as hot as the first.",
      },
    ],
  },

  story: {
    eyebrow: "The story",
    titleLine1: "The story behind",
    titleLine2: "Entrecôte Café de Paris.",
    body: "Chez Boubier, Genève, 1930. A house built on a single sauce and the discipline to change nothing about it.",
    readStory: "Read the story",
    timelineLabel: "Timeline",
  },

  experience: {
    eyebrow: "The experience",
    titleLine1: "The room",
    titleLine2: "does half the work.",
    intro: "Three ways to take the table, each shaped around a different kind of evening.",
    discover: "Discover",
    items: [
      {
        id: "private-dining",
        title: "Private dining",
        body: "A room held apart from the floor, for evenings that need their own walls.",
      },
      {
        id: "the-perfect-dinner",
        title: "The perfect dinner",
        body: "Two covers, the full sequence, and a table that no one is waiting on.",
      },
      {
        id: "group-dining",
        title: "Group dining",
        body: "The long table, served in one rhythm, so the room eats together.",
      },
    ],
  },

  behindTheScenes: {
    eyebrow: "Behind the scenes",
    title: "Before the table.",
    hint: "Scroll",
    frames: [
      { id: "fire", label: "Fire" },
      { id: "steak", label: "Steak" },
      { id: "sauce", label: "Sauce" },
      { id: "plating", label: "Plating" },
      { id: "dining-room", label: "Dining room" },
      { id: "table", label: "Table" },
    ],
  },

  locations: {
    eyebrow: "Our Locations",
    /** Rendered as `title` + `titleHighlight`, the second word in bordeaux. */
    title: "Our",
    titleHighlight: "Branches",
    intro: "Every table is booked ahead. Walk-ins are seated when the floor allows.",
    address: "Address",
    hours: "Opening hours",
    phone: "Phone",
    year: "Opened",
    directions: "Get Directions",
    readMore: "Read More",
    visitBranch: "Visit Branch",
    reserve: "Reserve here",
    viewAll: "View all locations",
    prevBranch: "Previous branch",
    nextBranch: "Next branch",
    /** `{number}` is replaced with the branch's position. */
    goToBranch: "Go to branch {number}",
  },

  social: {
    eyebrow: "The gallery",
    title: "In the room.",
    intro: "Fire, sauce, frites, and the floor at full service.",
    follow: "Follow",
    viewPost: "View post",
  },

  reservation: {
    detailsBar: "Details",
    summaryBar: "Summary",
    selectLocation: "Select Location",
    selectDate: "Select Date",
    selectTime: "Select Time",
    partySize: "Party Size",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email Address",
    enterFirstName: "ENTER FIRST NAME",
    enterLastName: "ENTER LAST NAME",
    enterEmail: "ENTER EMAIL",
    guests: "Guests",
    /** Shown in the summary before a field has been filled in. */
    empty: "—",
    /** Replace with the real cancellation terms before launch. */
    policy: "[CANCELLATION POLICY]",
    confirm: "Confirm Booking",
    submitting: "Sending",
    /**
     * Shown when the booking backend is not wired up. Deliberately does not
     * claim the reservation was received.
     */
    unavailable:
      "Online booking is not connected yet. Please call the branch to reserve.",
    required: "Please complete every field before confirming.",
  },

  finalCta: {
    eyebrow: "Reservations",
    titleLine1: "The table",
    titleLine2: "is waiting.",
    body: "Book ahead. The dining room fills early, and the second serving waits for no one.",
    cta: "Reserve your table",
  },

  footer: {
    tagline: "Steak. Fire. Sauce. Experience.",
    navigate: "Navigate",
    language: "Language",
    social: "Social",
    instagram: "Instagram",
    tiktok: "TikTok",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },

  /**
   * Placeholder tokens. These are the literal strings rendered wherever real
   * operational data is not yet available — never invented stand-ins.
   */
  placeholder: {
    address: "[ADDRESS]",
    phone: "[PHONE]",
    hours: "[OPENING HOURS]",
    price: "[PRICE]",
    city: "[CITY]",
    image: "Image",
  },

  a11y: {
    sectionNumber: "Section",
    imagePlaceholder: "Placeholder for photography",
    decorative: "",
    loading: "Loading",
    stageOf: "Stage {current} of {total}",
  },
} as const;

/**
 * Widens the `as const` literal types to plain strings while preserving object
 * shape AND tuple length. Without this, `Dictionary` would demand that the
 * Arabic dictionary contain the literal English strings. With it, `ar.ts`
 * must match every key and every array length — but supplies its own copy.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Widen<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof en>;

export default en;
