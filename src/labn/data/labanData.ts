export const PHONE_LOCAL = "0502693984";
export const PHONE_HREF = `tel:${PHONE_LOCAL}`;
export const WHATSAPP_INTL = "966502693984";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export interface RoyalTier {
  id: string;
  label: string;
  duration: string;
  price: number;
  oldPrice: number;
  highlightTag: string;
  emphasized?: boolean;
}

export interface SpaPackage {
  id: string;
  badge: string;
  badgeTone?: "warm" | "gold";
  kicker?: string;
  title: string;
  price?: number;
  oldPrice?: number;
  saved?: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  description: string;
  descriptionBefore?: string;
  descriptionBold?: string;
  descriptionAfter?: string;
  highlights: string[];
  whatsappMessage: string;
  tiers?: RoyalTier[];
}

export interface ExtraService {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  price: number;
  oldPrice: number;
  featured?: boolean;
  fullWidth?: boolean;
  variants?: string[];
}

export interface WinterFactor {
  id: string;
  icon: "car" | "snowflake" | "banknote";
  title: string;
  description: string;
}

export interface ComparisonPoint {
  id: string;
  icon:
    | "flame"
    | "award"
    | "clock"
    | "sparkles"
    | "trophy"
    | "snowflake"
    | "thumbsDown"
    | "alarmClock"
    | "alertTriangle"
    | "banknote";
  text: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  neighborhood: string;
  date: string;
  rating: number;
  serviceTag: string;
  text: string;
}

export const PACKAGE_1_ROYAL_VIP: SpaPackage = {
  id: "royal-warm-vip",
  badge: "العرض الأقوى والأكثر طلباً في لبن | خصم 50%",
  badgeTone: "warm",
  title: "المساج الملكي الشامل الدافئ VIP",
  price: 140,
  oldPrice: 280,
  saved: 140,
  image: "/dhahrat-laban/images/pkg-royal-massage.jpg",
  imageAlt:
    "غرفة المساج الملكي الشامل الدافئ VIP المدفأة في درة المساج فرع ظهرة لبن",
  imagePosition: "object-center",
  description:
    "ساعة كاملة من الدفء والراحة في غرفة مدفأة مسبقاً، مع تدليك احترافي بزيوت دافئة على يد أخصائيين رجال احترافيين من الفلبين، إندونيسيا، والهند لفك شد الظهر والرقبة بعد الدوام وزحمة المعلّق.",
  descriptionBefore:
    "ساعة كاملة من الدفء والراحة في غرفة مدفأة مسبقاً، مع تدليك احترافي بزيوت دافئة على يد ",
  descriptionBold: "أخصائيين رجال احترافيين من الفلبين، إندونيسيا، والهند",
  descriptionAfter: " لفك شد الظهر والرقبة بعد الدوام وزحمة المعلّق.",
  highlights: [
    "غرفة خاصة مدفأة 100% ومجهزة قبل وصولك",
    "زيوت مساج دافئة لراحة عميقة وفك الشد",
    "أخصائيون رجال: الفلبين، إندونيسيا، والهند",
    "متاح 24 ساعة بتعقيم صارم وأدوات استخدام واحد",
  ],
  whatsappMessage:
    "أرغب بحجز باقة المساج الملكي الشامل الدافئ VIP (ساعة VIP - 140 ريال) - فرع ظهرة لبن",
  tiers: [
    {
      id: "60m",
      label: "ساعة VIP",
      duration: "60 دقيقة",
      price: 140,
      oldPrice: 280,
      highlightTag: "عرض الواجهة",
      emphasized: true,
    },
    {
      id: "90m",
      label: "ساعة ونصف",
      duration: "90 دقيقة",
      price: 200,
      oldPrice: 400,
      highlightTag: "راحة أعمق",
    },
    {
      id: "120m",
      label: "ساعتين VIP",
      duration: "120 دقيقة",
      price: 250,
      oldPrice: 500,
      highlightTag: "استجمام كامل",
    },
  ],
};

export const GRID_PACKAGES: SpaPackage[] = [
  {
    id: "saving-cold-relief",
    badge: "أقوى صفقة شاملة | خصم 50%",
    badgeTone: "warm",
    kicker: "باقة التوفير وطرد البرد",
    title: "المساج الملكي الدافئ VIP + الحمام المغربي الملكي VIP",
    price: 250,
    oldPrice: 500,
    saved: 250,
    image: "/dhahrat-laban/images/pkg-cold-relief.jpg",
    imageAlt:
      "باقة التوفير وطرد البرد: بخار مغربي حار ومساج ملكي بزيوت دافئة في فرع ظهرة لبن",
    imagePosition: "object-center",
    description:
      "بدال ما تدفعها في جلسة عادية، خذ التجربة كاملة! بخار مغربي حار يطرد البرد وينظف بذمة، يليه مساج ملكي بزيوت دافئة يفك كل الشد والتعب من جسمك.",
    highlights: [
      "حمام مغربي ملكي VIP ببخار حار وتنظيف بذمة",
      "مساج ملكي دافئ VIP بزيوت دافئة لفك الشد",
      "غرف مدفأة بالكامل وأدوات استخدام واحد",
    ],
    whatsappMessage:
      "أرغب بحجز باقة التوفير وطرد البرد (المساج الملكي الدافئ VIP + الحمام المغربي الملكي VIP - 250 ريال) - فرع ظهرة لبن",
  },
  {
    id: "hot-stones",
    badge: "بطل ليالي الشتاء | خصم 50%",
    badgeTone: "warm",
    kicker: "دفء عميق لليالي الباردة",
    title: "مساج الأحجار الساخنة",
    price: 120,
    oldPrice: 240,
    saved: 120,
    image: "/dhahrat-laban/images/pkg-hot-stones.jpg",
    imageAlt:
      "أحجار بركانية ملساء وساخنة مع زيوت دافئة في درة المساج فرع ظهرة لبن",
    imagePosition: "object-center",
    description:
      "انسَ برد الليل؛ أحجار بركانية ملساء وساخنة مع زيوت دافئة تتغلغل حرارتها داخل العضلات المشدودة لتذيب التعب وتمنحك دفئاً عميقاً ونوماً مريحاً.",
    highlights: [
      "أحجار بركانية ملساء وساخنة مع زيوت دافئة",
      "حرارة مريحة تذيب التعب والشد بعد الدوام",
      "دفء عميق يمنحك هدوءاً ونوماً مريحاً",
    ],
    whatsappMessage:
      "أرغب بحجز باقة مساج الأحجار الساخنة (120 ريال) - فرع ظهرة لبن",
  },
  {
    id: "moroccan-bath-vip",
    badge: "بخار حار ونظافة بذمة | خصم 50%",
    badgeTone: "warm",
    title: "الحمام المغربي الملكي الشامل VIP",
    price: 150,
    oldPrice: 300,
    saved: 150,
    image: "/dhahrat-laban/images/pkg-moroccan-bath.jpg",
    imageAlt:
      "الحمام المغربي الملكي الشامل VIP بالبخار الحار والأعشاب في فرع ظهرة لبن",
    imagePosition: "object-[center_64%]",
    description:
      "غرفة بخار حارة تطرد البرد، صابون بلدي وأعشاب مغربية، طين البحر الميت، تنظيف بشرة وحمام زيت للشعر مع حركات مساجية دافئة — بأدوات استخدام واحد وتعقيم كامل.",
    highlights: [
      "صابون بلدي + أعشاب مغربية + طين البحر الميت",
      "تنظيف بشرة وحمام زيت للشعر وحركات مساجية دافئة",
      "أدوات استخدام واحد وتعقيم كامل بعد كل عميل",
    ],
    whatsappMessage:
      "أرغب بحجز باقة الحمام المغربي الملكي الشامل VIP (150 ريال) - فرع ظهرة لبن",
  },
  {
    id: "moroccan-beldi-soap",
    badge: "خيار سريع وموفر | خصم 50%",
    badgeTone: "gold",
    title: "باقة الحمام المغربي بالصابون البلدي",
    price: 100,
    oldPrice: 200,
    saved: 100,
    image: "/dhahrat-laban/images/pkg-beldi-soap.jpg",
    imageAlt:
      "باقة الحمام المغربي بالصابون البلدي وليفة التقشير والبخار الحار في فرع ظهرة لبن",
    imagePosition: "object-center",
    description:
      "تهيئة في غرفة البخار الحار وتنظيف كامل للجسم بالصابون البلدي المغربي لإزالة الجلد الميت وتدفئة الجسم بأفضل سعر في الحي.",
    highlights: [
      "تهيئة دافئة في غرفة بخار حار تطرد البرد",
      "تنظيف كامل بالصابون البلدي المغربي الأصيل",
      "إزالة الجلد الميت وانتعاش بأفضل سعر في الحي",
    ],
    whatsappMessage:
      "أرغب بحجز باقة الحمام المغربي بالصابون البلدي (100 ريال) - فرع ظهرة لبن",
  },
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: "thai-plus-moroccan",
    title: "المساج التايلندي + الحمام المغربي",
    subtitle: "بخار مغربي حار لتدفئة الجسم متبوع بجلسة ضغط وتمدد تايلندي لاستعادة النشاط",
    category: "باقة مزدوجة",
    price: 225,
    oldPrice: 450,
    fullWidth: true,
  },
  {
    id: "thai-massage",
    title: "المساج التايلندي",
    subtitle: "تقنيات ضغط وتمدد احترافية لفك الشد وتنشيط الجسم",
    category: "المساج",
    price: 125,
    oldPrice: 250,
  },
  {
    id: "shiatsu",
    title: "مساج الشياتسو",
    subtitle: "ضغط متوازن وهادئ لتخفيف التعب والشد اليومي",
    category: "المساج",
    price: 110,
    oldPrice: 220,
  },
  {
    id: "reflexology",
    title: "مساج الرفلكسلوجي",
    subtitle: "تدليك مريح لنقاط القدمين لتخفيف إجهاد الوقوف والقيادة",
    category: "المساج",
    price: 120,
    oldPrice: 240,
  },
  {
    id: "specialty-baths",
    title: "حمام الأعشاب / طين البحر الميت / صنفرة الجسم",
    subtitle: "اختر نوع الحمام المفضل لديك عند الحجز:",
    category: "الحمام المغربي",
    price: 125,
    oldPrice: 250,
    variants: ["حمام الأعشاب", "حمام طين البحر الميت", "حمام صنفرة الجسم"],
  },
  {
    id: "warm-jacuzzi",
    title: "الجاكوزي الدافئ",
    subtitle: "استرخاء مائي دافئ مثالي قبل أو بعد جلستك في ليالي الشتاء",
    category: "الاستجمام الدافئ",
    price: 60,
    oldPrice: 120,
  },
  {
    id: "pedicure-both",
    title: "بديكير اليدين والقدمين",
    subtitle: "عناية متكاملة وتنظيف متقن لليدين والقدمين بأدوات معقمة",
    category: "العناية الشخصية",
    price: 140,
    oldPrice: 280,
  },
  {
    id: "groom-vip",
    title: "الباقة الملكية الخاصة للعرسان VIP",
    subtitle: "تجربة تجهيز واسترخاء ملكية متكاملة (مساج + بودي كير + حمام مغربي + جاكوزي)",
    category: "باقة متكاملة",
    price: 400,
    oldPrice: 800,
    featured: true,
    fullWidth: true,
  },
];

export const WINTER_FACTORS: WinterFactor[] = [
  {
    id: "muallaq-traffic",
    icon: "car",
    title: "زحمة المعلّق والقيادة اليومية",
    description:
      "الوقوف الطويل في الزحمة يومياً يضغط على أسفل الظهر والرقبة والقدمين، ويخليك ترجع البيت منهك ومشدود.",
  },
  {
    id: "winter-cold",
    icon: "snowflake",
    title: "برد الشتاء وتيبّس الجسم",
    description:
      "برودة الليل تزيد من ثقل العضلات والخمول، وتخليك تكره فكرة المساج إذا ما كانت الغرفة مدفأة والزيوت دافئة.",
  },
  {
    id: "ordinary-shops",
    icon: "banknote",
    title: "إحباط المحلات العادية و'مسح الزيت'",
    description:
      "كثير محلات في الحي تأخذ فلوسك بدون نظافة مضمونة ولا مهارة حقيقية في فك الشد، وتطلع منها بنفس التعب.",
  },
];

export const COMPARISON_DURRAT: ComparisonPoint[] = [
  {
    id: "d-warm",
    icon: "flame",
    text: "غرف مدفأة مسبقاً وزيوت دافئة وبخار حار يطرد البرد.",
  },
  {
    id: "d-team",
    icon: "award",
    text: "أخصائيون رجال احترافيون (الفلبين، إندونيسيا، الهند) يفكون الشد صح.",
  },
  {
    id: "d-24h",
    icon: "clock",
    text: "خدمة 24 ساعة – حياك فجراً أو ليلاً بأي وقت يناسبك.",
  },
  {
    id: "d-clean",
    icon: "sparkles",
    text: "نظافة وتعقيم صارم وأدوات استخدام واحد لكل عميل.",
  },
  {
    id: "d-trust",
    icon: "trophy",
    text: "ثقة أكثر من 15,000 عميل و 5 فروع بالرياض.",
  },
];

export const COMPARISON_OTHERS: ComparisonPoint[] = [
  {
    id: "o-cold",
    icon: "snowflake",
    text: "غرف باردة وزيت بارد يخليك تندم على الجلسة في الشتاء.",
  },
  {
    id: "o-skill",
    icon: "thumbsDown",
    text: 'مجرد "مسح زيت" سريع بدون مهارة ولا فك شد.',
  },
  {
    id: "o-hours",
    icon: "alarmClock",
    text: "أوقات محدودة وتضطر تنتظر أو تلقاهم مقفلين.",
  },
  {
    id: "o-clean",
    icon: "alertTriangle",
    text: "مستوى نظافة وتعقيم غير مضمون.",
  },
  {
    id: "o-value",
    icon: "banknote",
    text: "تدفع نفس السعر تقريباً بدون ما تاخذ الراحة اللي تستاهلها.",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "خالد العتيبي",
    neighborhood: "ظهرة لبن · تقييم جوجل",
    date: "قبل 5 أيام",
    rating: 5,
    serviceTag: "المساج الملكي الدافئ VIP (140 ريال)",
    text: "جربت محلات كثيرة في لبن وكان أغلبها مسح زيت، لكن درة المساج فرق شاسع! أخذت عرض المساج الملكي بـ 140 ريال مع أخصائي فلبيني فاهم شغله وفك شد الظهر والرقبة بعد زحمة المعلّق. الغرفة دافية والنظافة تفتح النفس.",
  },
  {
    id: "rev-2",
    name: "ماجد القحطاني",
    neighborhood: "ظهرة لبن · تقييم جوجل",
    date: "قبل أسبوعين",
    rating: 5,
    serviceTag: "المساج الملكي + الحمام المغربي VIP",
    text: "أحلى ميزة إنهم مفتوحين 24 ساعة، جيتهم بعد منتصف الليل والجو بارد ولقيت الاستقبال ممتاز والغرفة مدفأة وجاهزة. البخار المغربي حار جداً ونظافة بذمة وأدوات استخدام واحد، والأخصائي الإندونيسي شغله متقن ومريح.",
  },
  {
    id: "rev-3",
    name: "تركي الحربي",
    neighborhood: "غرب الرياض · تقييم جوجل",
    date: "قبل شهر",
    rating: 5,
    serviceTag: "المساج الملكي الدافئ + أحجار ساخنة",
    text: "القيمة مقابل 140 ريال ممتازة جداً وما تلقى هالمستوى في الحي. تعقيم واضح وهدوء تام، والأخصائيين الرجال عندهم سواء من الهند أو الفلبين أو إندونيسيا كلهم محترفين. جربت أخصائي هندي بالزيوت الدافئة وطلعت مرتاح ونشيط.",
  },
];

export const LABAN_MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.704049383355!2d46.569580124082925!3d24.633883154285567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f1f4422002d2d%3A0xcbc60fec520a0737!2z2K_YsdipINin2YTZhdiz2KfYrCDZiNin2YTYqtiv2YTZitmDINin2YTYsdmK2KfYttmKIC0g2LjZh9ix2Kkg2YTYqNmG!5e0!3m2!1sar!2ssa!4v1797384916264!5m2!1sar!2ssa";
