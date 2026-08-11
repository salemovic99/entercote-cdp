import type { Dictionary } from "./en";

/**
 * Arabic dictionary.
 *
 * Written as Arabic copy, not as a translation of the English line by line —
 * headline rhythm, sentence length and idiom are chosen for Arabic. `satisfies
 * Dictionary` enforces key and array-length parity with `en.ts` at compile
 * time, so the two can never drift apart silently.
 *
 * The same content rule applies: only brand-supplied facts, everything else a
 * bracketed placeholder.
 */

const ar = {
  brand: {
    name: "أنتروكوت كافيه دو باريس",
    shortName: "أنتروكوت",
    heritage: "شي بوبييه ١٩٣٠",
    origin: "جنيف",
  },

  nav: {
    story: "الحكاية",
    locations: "الفروع",
    reservations: "الحجوزات",
    reserve: "احجز",
    reserveTable: "احجز طاولتك",
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    skipToContent: "تخطَّ إلى المحتوى",
    home: "الرئيسية",
    call: "اتصل بنا",
  },

  language: {
    label: "اللغة",
    switchTo: "Switch to English",
    current: "اللغة الحالية: العربية",
  },

  hero: {
    eyebrow: "شي بوبييه · جنيف ١٩٣٠",
    // `قطعة` (the cut of meat), not `قَطْع` (the act of cutting) — it is the
    // noun the ticker and the tagline already use, so the brand's key word
    // stays the same across the site. The leading و on the second line is not
    // decoration: English gets its parallelism from repeating "the perfect",
    // Arabic gets it from the connective, and the two lines then scan as one.
    titleLine1: "القطعةُ المثالية.",
    titleLine2: "واللحظةُ المثالية.",
    tagline: "قطعةٌ واحدة، وصلصةٌ واحدة، وتجربةٌ تبقى في الذاكرة.",
    reserveTable: "احجز طاولتك",
    scroll: "تابع",
    skipIntro: "تخطّي المقدّمة",
  },

  ticker: {
    items: [
      "قطعةٌ واحدة مميّزة",
      "صلصة كافيه دو باريس",
      "منذ عام ١٩٣٠",
      "بطاطس مقلية تُجدَّد بلا انقطاع",
      "جنيف · باريس",
    ],
  },

  signature: {
    eyebrow: "الطبق المميّز",
    titleLine1: "شريحة اللحم",
    titleLine2: "في قلب المشهد.",
    intro:
      "قطعةٌ واحدة، تُقطَّع رقيقةً وتُقدَّم على مرحلتين، لتصل الثانية ساخنةً كالأولى. تُسكب الصلصة أمامك على الطاولة، والبطاطس لا تتوقّف.",
  },

  sauce: {
    eyebrow: "الصلصة",
    titleLine1: "السرُّ",
    titleLine2: "خلف شريحة اللحم.",
    body: "صلصة زبدةٍ وُلدت في جنيف عام ١٩٣٠، وانتقلت بروحها ذاتها إلى كل طاولةٍ منذ ذلك الحين. هي السبب في أن الطبق يصل مرّتين.",
    recipeNote: "كافيه دو باريس · جنيف، ١٩٣٠",
  },

  fireToPlate: {
    eyebrow: "من النار إلى الطبق",
    title: "أربع مراحل.",
    intro: "لا شيء على الطبق جاء مصادفة. كل مرحلةٍ وُجدت لتحمي التي تليها.",
    stages: [
      {
        index: "01",
        title: "القطع",
        body: "يُنظَّف الأنتروكوت ويُقطَّع رقيقاً، لتحمل كل شريحةٍ القدر ذاته من الدهن والقدر ذاته من الصلصة.",
      },
      {
        index: "02",
        title: "النار",
        body: "حرارةٌ عالية لوقتٍ قصير. تكفي لتكوين القشرة، وتقصر عن أن يفقد القلب لونه.",
      },
      {
        index: "03",
        title: "الصلصة",
        body: "زبدةٌ وأعشاب وطريقة كافيه دو باريس — تُحفظ على حرارتها دون أن تغلي، ولا تُسكب إلا على الطاولة.",
      },
      {
        index: "04",
        title: "الطبق",
        body: "يُقدَّم على نصفين. ينتظر الثاني على الحرارة، لتأتي آخر لقمةٍ ساخنةً كأولها.",
      },
    ],
  },

  story: {
    eyebrow: "الحكاية",
    titleLine1: "الحكاية خلف",
    titleLine2: "أنتروكوت كافيه دو باريس.",
    body: "شي بوبييه، جنيف، ١٩٣٠. بيتٌ قام على صلصةٍ واحدة، وعلى الانضباط في ألّا يتغيّر فيها شيء.",
    readStory: "اقرأ الحكاية",
    timelineLabel: "المسار الزمني",
  },

  behindTheScenes: {
    eyebrow: "خلف الكواليس",
    title: "قبل الطاولة.",
    hint: "تابع",
    frames: [
      { id: "fire", label: "النار" },
      { id: "steak", label: "اللحم" },
      { id: "sauce", label: "الصلصة" },
      { id: "plating", label: "التقديم" },
      { id: "dining-room", label: "الصالة" },
      { id: "table", label: "الطاولة" },
    ],
  },

  locations: {
    eyebrow: "فروعنا",
    title: "فروعُ",
    titleHighlight: "أنتروكوت",
    intro: "الطاولات تُحجز مسبقاً، ويُستقبَل الزوار دون حجز متى اتّسعت الصالة.",
    address: "العنوان",
    hours: "ساعات العمل",
    phone: "الهاتف",
    year: "سنة الافتتاح",
    directions: "الاتجاهات",
    readMore: "اقرأ المزيد",
    visitBranch: "زُر الفرع",
    reserve: "احجز هنا",
    viewAll: "عرض جميع الفروع",
    prevBranch: "الفرع السابق",
    nextBranch: "الفرع التالي",
    goToBranch: "الانتقال إلى الفرع {number}",
  },

  social: {
    eyebrow: "المعرض",
    title: "داخل المكان.",
    intro: "نارٌ وصلصة وبطاطس، وصالةٌ في ذروة خدمتها.",
    follow: "تابِعنا",
    viewPost: "عرض المنشور",
  },

  reservation: {
    detailsBar: "التفاصيل",
    summaryBar: "الملخّص",
    selectLocation: "اختر الفرع",
    selectDate: "اختر التاريخ",
    selectTime: "اختر الوقت",
    partySize: "عدد الضيوف",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    enterFirstName: "اكتب الاسم الأول",
    enterLastName: "اكتب اسم العائلة",
    enterEmail: "اكتب البريد الإلكتروني",
    enterPhone: "اكتب رقم الهاتف",
    guests: "الضيوف",
    empty: "—",
    policy: "[سياسة الإلغاء]",
    confirm: "تأكيد الحجز",
    submitting: "جارٍ الإرسال",
    unavailable: "الحجز الإلكتروني غير مُفعّل بعد. يُرجى الاتصال بالفرع للحجز.",
    required: "يُرجى تعبئة جميع الحقول قبل التأكيد.",
  },

  finalCta: {
    eyebrow: "الحجوزات",
    titleLine1: "الطاولة",
    titleLine2: "بانتظارك.",
    body: "احجز مسبقاً. تمتلئ الصالة مبكراً، والتقديمة الثانية لا تنتظر أحداً.",
    cta: "احجز طاولتك",
  },

  footer: {
    tagline: "لحمٌ. نار. صلصة. تجربة.",
    navigate: "التنقّل",
    language: "اللغة",
    social: "تابعنا",
    instagram: "إنستغرام",
    facebook: "فيسبوك",
    tiktok: "تيك توك",
    whatsapp: "واتساب",
    rights: "جميع الحقوق محفوظة.",
    backToTop: "العودة إلى الأعلى",
  },

  placeholder: {
    address: "[العنوان]",
    phone: "[الهاتف]",
    hours: "[ساعات العمل]",
    price: "[السعر]",
    city: "[المدينة]",
    image: "صورة",
  },

  a11y: {
    sectionNumber: "القسم",
    imagePlaceholder: "موضع مخصّص للصورة",
    decorative: "",
    loading: "جارٍ التحميل",
    stageOf: "المرحلة {current} من {total}",
  },
} satisfies Dictionary;

export default ar;
