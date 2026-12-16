export const PHONE_LOCAL = "0558617897";
export const PHONE_HREF = `tel:${PHONE_LOCAL}`;
export const WHATSAPP_INTL = "966558617897";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export interface RoyalTier {
  id: string;
  label: string;
  note?: string;
  duration: string;
  price: number;
  oldPrice: number;
  highlightTag?: string;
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
  icon: "snowflake" | "briefcase" | "moon";
  title: string;
  description: string;
}

export interface TrustPillar {
  id: string;
  icon: "shield" | "award" | "flame" | "map";
  title: string;
  textBefore: string;
  textBold?: string;
  textAfter?: string;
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

export const PACKAGE_1_COLD_RELIEF: SpaPackage = {
  id: "royal-winter-complete",
  badge: "اختيار الشتاء الأول | خصم 50%",
  badgeTone: "warm",
  kicker: "الباقة الملكية المتكاملة لطرد البرد",
  title: "المساج الملكي VIP + الحمام المغربي الملكي VIP",
  price: 250,
  oldPrice: 500,
  saved: 250,
  image: "/Irqah/images/pkg-cold-relief.jpg",
  imageAlt: "غرفة بخار مغربي حارة وزيت مساج دافئ ضمن الباقة الملكية المتكاملة في فرع عرقة",
  imagePosition: "object-center",
  description:
    "التجربة الكاملة لليالي عرقة الباردة بدون استعجال؛ نبدأ بغرفة بخار مغربي حارة تطرد البرد وتجدد بشرتك بتنظيف شامل، ثم تنتقل لغرفة دافئة وهادئة لجلسة مساج ملكي بزيوت دافئة تفك كل الشد العضلي.",
  highlights: [
    "غرفة بخار مغربي حارة وتنظيف شامل للبشرة",
    "جلسة مساج ملكي VIP بزيوت دافئة لفك الشد",
    "غرفة خاصة مدفأة وهادئة بخصوصية تامة",
    "أدوات استخدام واحد وتعقيم بأعلى المعايير",
  ],
  whatsappMessage:
    "أرغب بحجز الباقة الملكية المتكاملة لطرد البرد (المساج الملكي VIP + الحمام المغربي الملكي VIP - 250 ريال) - فرع عرقة",
};

export const PACKAGE_2_ROYAL_VIP: SpaPackage = {
  id: "royal-comprehensive-vip",
  badge: "الأكثر طلباً في عرقة | خصم 50%",
  badgeTone: "warm",
  title: "المساج الملكي الشامل VIP",
  image: "/Irqah/images/pkg-royal-massage.jpg",
  imageAlt: "غرفة المساج الملكي الشامل VIP المدفأة في درة المساج فرع حي عرقة",
  imagePosition: "object-center",
  description:
    "هدوء تام وخصوصية كاملة في غرفة مدفأة مسبقاً، مع تدليك احترافي بزيوت دافئة على يد أخصائيين رجال محترفين (إندونيسيين، فلبينيين، وهنود) لإزالة إجهاد العمل واستعادة صفاء ذهنك.",
  highlights: [
    "غرفة مستقلة مدفأة مسبقاً وهدوء تام",
    "زيوت دافئة مختارة لتخفيف الإجهاد والشد",
    "أخصائيون رجال: إندونيسيون، فلبينيون، وهنود",
    "نظافة وتعقيم صارم بعد كل عميل",
  ],
  whatsappMessage: "أرغب بحجز باقة المساج الملكي الشامل VIP - فرع عرقة",
  tiers: [
    {
      id: "60m",
      label: "ساعة VIP",
      duration: "60 دقيقة",
      price: 140,
      oldPrice: 280,
    },
    {
      id: "90m",
      label: "ساعة ونصف",
      note: "راحة أعمق",
      duration: "90 دقيقة",
      price: 200,
      oldPrice: 400,
      highlightTag: "راحة أعمق",
      emphasized: true,
    },
    {
      id: "120m",
      label: "ساعتين VIP",
      note: "استجمام متكامل",
      duration: "120 دقيقة",
      price: 250,
      oldPrice: 500,
      highlightTag: "استجمام متكامل",
      emphasized: true,
    },
  ],
};

export const GRID_PACKAGES: SpaPackage[] = [
  {
    id: "moroccan-bath-vip",
    badge: "بخار حار يطرد البرد | خصم 50%",
    badgeTone: "warm",
    title: "الحمام المغربي الملكي الشامل VIP",
    price: 150,
    oldPrice: 300,
    saved: 150,
    image: "/Irqah/images/pkg-moroccan-bath.jpg",
    imageAlt: "الحمام المغربي الملكي الشامل VIP بالصابون البلدي والبخار الحار في فرع عرقة",
    imagePosition: "object-[center_64%]",
    description:
      "بخار حار وكثيف يذيب برودة الجو، مع الصابون البلدي، الأعشاب المغربية الطبيعية، طين البحر الميت، تنظيف البشرة وقناع الوجه، حمام زيت للشعر، وحركات مساجية دافئة — بأدوات استخدام واحد وتعقيم كامل.",
    highlights: [
      "صابون بلدي + أعشاب مغربية + طين البحر الميت",
      "تنظيف بشرة وقناع للوجه وحمام زيت للشعر",
      "أدوات استخدام واحد وتعقيم كامل",
    ],
    whatsappMessage:
      "أرغب بحجز باقة الحمام المغربي الملكي الشامل VIP (150 ريال) - فرع عرقة",
  },
  {
    id: "hot-stones",
    badge: "بطل ليالي الشتاء | خصم 50%",
    badgeTone: "warm",
    title: "مساج الأحجار الساخنة",
    price: 120,
    oldPrice: 240,
    saved: 120,
    image: "/Irqah/images/pkg-hot-stones.jpg",
    imageAlt: "أحجار بركانية ملساء وساخنة مع زيوت دافئة في درة المساج فرع عرقة",
    imagePosition: "object-center",
    description:
      "مثالي لأجواء عرقة الباردة؛ أحجار بركانية ملساء وساخنة مع زيوت دافئة تتغلغل حرارتها داخل العضلات المشدودة لتذيب التوتر وتمنحك دفئاً عميقاً ونوماً هادئاً.",
    highlights: [
      "أحجار بركانية ملساء وساخنة مع زيوت دافئة",
      "دفء عميق يتغلغل في العضلات المشدودة",
      "مثالي لإذابة التوتر ونوم هادئ ومريح",
    ],
    whatsappMessage:
      "أرغب بحجز باقة مساج الأحجار الساخنة (120 ريال) - فرع عرقة",
  },
  {
    id: "executive-care",
    badge: "مفضلة لرجال الأعمال | خصم 50%",
    badgeTone: "gold",
    kicker: "باقة العناية الراقية",
    title: "المساج الملكي VIP + بديكير اليدين والقدمين",
    price: 250,
    oldPrice: 500,
    saved: 250,
    image: "/Irqah/images/pkg-royal-pedicure.jpg",
    imageAlt: "باقة العناية الراقية: المساج الملكي VIP مع بديكير اليدين والقدمين في فرع عرقة",
    imagePosition: "object-center",
    description:
      "اجمع بين الاسترخاء والعناية الشخصية في زيارة واحدة؛ جلسة مساج ملكي دافئة تريح جسمك، مع بديكير متقن ونظيف لليدين والقدمين وإزالة التشققات.",
    highlights: [
      "جلسة مساج ملكي VIP دافئة ومريحة",
      "بديكير متقن لليدين والقدمين وإزالة التشققات",
      "عناية شخصية راقية بأدوات معقمة بالكامل",
    ],
    whatsappMessage:
      "أرغب بحجز باقة العناية الراقية (المساج الملكي VIP + بديكير اليدين والقدمين - 250 ريال) - فرع عرقة",
  },
  {
    id: "recovery-vitality",
    badge: "للرياضيين وفك التيبّس | خصم 50%",
    badgeTone: "gold",
    kicker: "باقة الاستشفاء والنشاط",
    title: "المساج التايلندي + الحمام المغربي (أعشاب أو طين بحر ميت)",
    price: 225,
    oldPrice: 450,
    saved: 225,
    image: "/Irqah/images/pkg-thai-bath.jpg",
    imageAlt: "باقة الاستشفاء والنشاط: المساج التايلندي والحمام المغربي في فرع عرقة",
    imagePosition: "object-center",
    description:
      "تدفئة مثالية للعضلات عبر البخار الحار، متبوعة بتقنيات الضغط والتمدد التايلندي لفك التيبّس واستعادة مرونة الجسم.",
    highlights: [
      "حمام مغربي حار بالأعشاب أو طين البحر الميت",
      "تقنيات ضغط وتمدد تايلندي لفك التيبّس",
      "استعادة مرونة الجسم والنشاط بعد التمرين",
    ],
    whatsappMessage:
      "أرغب بحجز باقة الاستشفاء والنشاط (المساج التايلندي + الحمام المغربي - 225 ريال) - فرع عرقة",
  },
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: "groom-vip",
    title: "الباقة الملكية الخاصة للعرسان VIP",
    subtitle: "مساج + بودي كير + حمام مغربي + جاكوزي",
    category: "باقة متكاملة",
    price: 400,
    oldPrice: 800,
    featured: true,
    fullWidth: true,
  },
  {
    id: "thai-massage",
    title: "المساج التايلندي",
    subtitle: "ضغط وتمدد احترافي لفك التيبّس وتنشيط الجسم",
    category: "المساج",
    price: 125,
    oldPrice: 250,
  },
  {
    id: "reflexology",
    title: "مساج الرفلكسلوجي (نقاط القدمين)",
    subtitle: "تنشيط نقاط الانعكاس لراحة القدمين وتخفيف الإجهاد",
    category: "المساج",
    price: 120,
    oldPrice: 240,
  },
  {
    id: "shiatsu",
    title: "مساج الشياتسو",
    subtitle: "ضغط متوازن وهادئ لتخفيف التوتر والشد العضلي",
    category: "المساج",
    price: 110,
    oldPrice: 220,
  },
  {
    id: "specialty-baths",
    title: "حمام الأعشاب المغربية / حمام طين البحر الميت / حمام صنفرة الجسم",
    subtitle: "اختر نوع الحمام المفضل لديك عند الحجز:",
    category: "الحمام المغربي",
    price: 125,
    oldPrice: 250,
    variants: [
      "حمام الأعشاب المغربية",
      "حمام طين البحر الميت",
      "حمام صنفرة الجسم",
    ],
  },
  {
    id: "moroccan-beldi",
    title: "الحمام المغربي بالصابون البلدي",
    subtitle: "بخار حار وتنظيف تقليدي أصيل بالصابون البلدي",
    category: "الحمام المغربي",
    price: 100,
    oldPrice: 200,
  },
  {
    id: "pedicure-both",
    title: "بديكير اليدين والقدمين",
    subtitle: "عناية متكاملة وتنظيف متقن وإزالة التشققات",
    category: "العناية الشخصية",
    price: 140,
    oldPrice: 280,
  },
  {
    id: "pedicure-feet",
    title: "بديكير القدمين",
    subtitle: "تنظيف وعناية ونعومة للقدمين بأدوات معقمة",
    category: "العناية الشخصية",
    price: 100,
    oldPrice: 200,
  },
  {
    id: "pedicure-hands",
    title: "بديكير اليدين",
    subtitle: "ترتيب وعناية راقية ونظيفة لليدين",
    category: "العناية الشخصية",
    price: 70,
    oldPrice: 140,
  },
  {
    id: "warm-jacuzzi",
    title: "الجاكوزي الدافئ",
    subtitle: "استرخاء مائي دافئ مثالي قبل أو بعد جلستك في ليالي الشتاء",
    category: "الاستجمام الدافئ",
    price: 60,
    oldPrice: 120,
    fullWidth: true,
  },
];

export const WINTER_FACTORS: WinterFactor[] = [
  {
    id: "west-riyadh-cold",
    icon: "snowflake",
    title: "لسعة برد ليالي غرب الرياض",
    description:
      "البرودة القارسة والجلسات الشتوية المفتوحة تزيد من إحساس الجسم بالتيبّس والثقل في الظهر والأكتاف وتجعلك تشعر بالخمول.",
  },
  {
    id: "work-pressure",
    icon: "briefcase",
    title: "ضغط العمل والاجتماعات الطويلة",
    description:
      "ساعات التركيز الطويلة والقيادة اليومية تراكم الإجهاد والتوتر في الرقبة والكتفين وأسفل الظهر دون أن تشعر.",
  },
  {
    id: "poor-rest",
    icon: "moon",
    title: "قلة الراحة وضعف نشاط الغد",
    description:
      "النوم بجسم بارد ومجهد يسرق منك جودة الراحة الليلية، ويجعلك تبدأ يومك التالي بدون تركيز أو طاقة.",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "privacy",
    icon: "shield",
    title: "خصوصية وهدوء ونظافة صارمة",
    textBefore:
      "غرف مستقلة وهادئة، تعقيم مستمر بعد كل عميل، ومناشف وأدوات استخدام واحد تمنحك راحة بال تامة.",
  },
  {
    id: "specialists",
    icon: "award",
    title: "أخصائيون رجال بمهارة عالية جداً",
    textBefore: "نخبة من الأخصائيين الرجال المحترفين من ",
    textBold: "إندونيسيا، الفلبين، والهند",
    textAfter:
      "؛ خبرة حقيقية في التدليك العلاجي وفك الشد والحمام المغربي المتقن.",
  },
  {
    id: "warmth",
    icon: "flame",
    title: "دفء مضمون في ليالي الشتاء",
    textBefore:
      "غرف مدفأة مسبقاً، زيوت مساج دافئة، وبخار حمام مغربي حار يطرد برد عرقة من أول دقائق.",
  },
  {
    id: "proximity",
    icon: "map",
    title: "دقائق من بيتك بدون زحمة",
    textBefore:
      "موقع مريح وقريب لسكان عرقة، السفارات، الخزامى، والدرعية لتستمتع براحتك دون مشاوير طويلة.",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "عبدالله الدوسري",
    neighborhood: "حي عرقة · تقييم جوجل",
    date: "قبل أسبوع",
    rating: 5,
    serviceTag: "المساج الملكي + الحمام المغربي",
    text: "أكثر شي لفتني الهدوء والخصوصية التامة والنظافة العالية؛ كل الأدوات استخدام واحد والغرفة كانت مدفأة وجاهزة قبل ما أدخل. البخار المغربي حار وممتاز والمساج بالزيوت الدافئة فك كل تعب الأسبوع.",
  },
  {
    id: "rev-2",
    name: "فهد القحطاني",
    neighborhood: "حي الخزامى · تقييم جوجل",
    date: "قبل أسبوعين",
    rating: 5,
    serviceTag: "المساج الملكي الشامل VIP",
    text: "صراحة الأخصائيين الرجال عندهم خبرة ومهارة واضحة جداً، أخذت جلسة ساعة ونصف مع أخصائي إندونيسي وعرف نقاط الشد في الظهر والرقبة من أول دقيقة. استقبال راقٍ وتعامل محترم وموقع قريب بدون زحمة.",
  },
  {
    id: "rev-3",
    name: "سلطان الغامدي",
    neighborhood: "حي السفارات · تقييم جوجل",
    date: "قبل شهر",
    rating: 5,
    serviceTag: "الحمام المغربي الملكي + أحجار ساخنة",
    text: "بالبداية استغربت من السعر مع خصم 50% لكن بعد التجربة القيمة أعلى بكثير من السعر! تعقيم ممتاز، رقي في التفاصيل، وحمام مغربي متقن فعلاً مع دفء يطرد البرد. صار وجهتي المعتمدة في غرب الرياض.",
  },
];

export const IRQAH_MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.0580232252532!2d46.598478924081896!3d24.690532052035408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f1da6f416b2a3%3A0x9f3cfd8527f4c483!2z2K_YsdipINin2YTZhdiz2KfYrCDZiNin2YTYqtiv2YTZitmDINin2YTYsdmK2KfYttmKIC0g2LnYsdmC2Kk!5e0!3m2!1sar!2ssa!4v1797382114325!5m2!1sar!2ssa";
