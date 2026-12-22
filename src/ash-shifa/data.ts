import vipRoom from "./assets/images/vip-room.jpg";
import comboSteam from "./assets/images/combo-steam.jpg";
import hotStones from "./assets/images/hot-stones.jpg";
import hammamRoyal from "./assets/images/hammam-royal.jpg";
import beldiSoap from "./assets/images/beldi-soap.jpg";
import winterRest from "./assets/images/winter-rest.jpg";

export const PHONE_TEL = "tel:0531842740";
export const PHONE_LABEL = "0531842740";
export const MAP_URL = "https://share.google/iBq8EPodCpSEypYQ5";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3629.6211887219642!2d46.686858824084716!3d24.53318695827434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f0f11bb03305b%3A0x4650b0d6b8051a19!2z2K_YsdipINin2YTZhdiz2KfYrCDZiNin2YTYqtiv2YTZitmDINin2YTYsdmK2KfYttmKIC0g2KfZhNi02YHYpw!5e0!3m2!1sar!2ssa!4v1797890208387!5m2!1sar!2ssa";

/** رابط الشريط السفلي كما هو مطلوب حرفياً */
export const WA_STICKY =
  "https://wa.me/966531842740?text=%D8%A3%D9%87%D9%84%D8%A7%20%D9%88%D8%B3%D9%87%D9%84%D8%A7%20%D8%AF%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%AC%20%D9%81%D8%B1%D8%B9%20%D8%A7%D9%84%D8%B4%D9%81%D8%A7%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A3%D8%AD%D8%AC%D8%B2";

export const TRUST_LINE =
  "دقائقك فعلية 100% • قوة الضغط (خفيف / وسط / قوي) تتعدل على راحتك • السعر شامل بدون شروط مخفية";

export function wa(text: string) {
  return `https://wa.me/966531842740?text=${encodeURIComponent(text)}`;
}

export function bookingText(service: string, price: number) {
  return `السلام عليكم، أبي أحجز في فرع الشفا اليوم: ${service} بـ ${price} ريال. وش أقرب موعد متاح؟`;
}

export type Duration = {
  id: string;
  name: string;
  minutes: number;
  tag: string;
  price: number;
  old: number;
  save: number;
};

export const DURATIONS: Duration[] = [
  { id: "60", name: "ساعة VIP", minutes: 60, tag: "عرض الواجهة", price: 140, old: 280, save: 140 },
  { id: "90", name: "ساعة ونصف", minutes: 90, tag: "راحة أعمق", price: 200, old: 400, save: 200 },
  { id: "120", name: "ساعتين VIP", minutes: 120, tag: "استجمام كامل", price: 250, old: 500, save: 250 },
];

export function vipText(d: Duration) {
  return `السلام عليكم، أبي أحجز في فرع الشفا اليوم: المساج الملكي الشامل الدافئ VIP - ${d.name} (${d.minutes} دقيقة) بـ ${d.price} ريال. وش أقرب موعد متاح؟`;
}

export const HERO_WA = wa("السلام عليكم، أبي أحجز في فرع الشفا. وش أقرب موعد للباقات الشتوية؟");
export const HELP_WA = wa(
  "السلام عليكم، أنا محتار في فرع الشفا. التعب عندي في مكان معيّن، ساعدوني أختار الباقة المناسبة ووش أقرب موعد؟",
);
export const PROBLEM_WA = wa("السلام عليكم، أبي أحجز المساج الملكي الدافئ في فرع الشفا بـ 140 ريال. وش أقرب موعد متاح؟");

export type FilterId = "back" | "legs" | "full";

export const FILTERS: {
  id: FilterId;
  label: string;
  target: string;
  hint: string;
  openServices?: boolean;
}[] = [
  {
    id: "back",
    label: "ظهري وكتوفي",
    target: "pkg-stones",
    hint: "الأنسب لظهرك وكتوفك: مساج الأحجار الساخنة — حرارة تذيب الشد بعد الدوام.",
  },
  {
    id: "legs",
    label: "رجولي بعد الوقفة",
    target: "svc-reflex",
    hint: "الأنسب لرجولك بعد الوقفة: مساج الرفلكسلوجي — نقاط القدمين بعد القيادة والوقوف.",
    openServices: true,
  },
  {
    id: "full",
    label: "جسمي كله",
    target: "pkg-royal",
    hint: "الأنسب لجسمك كله: المساج الملكي الشامل الدافئ — ساعة على كامل الجسم.",
  },
];

export type PhotoPackage = {
  id: string;
  image: string;
  alt: string;
  badge: string;
  kicker?: string;
  title: string;
  price: number;
  old: number;
  save: number;
  desc: string;
  focus: string;
  features: string[];
};

export const PHOTO_PACKAGES: PhotoPackage[] = [
  {
    id: "pkg-combo",
    image: comboSteam,
    alt: "بخار مغربي دافئ مع فانوس ذهبي وفوط في فرع الشفا",
    badge: "أقوى صفقة شاملة | خصم 50%",
    kicker: "باقة التوفير وطرد البرد",
    title: "المساج الملكي الدافئ VIP + الحمام المغربي الملكي VIP",
    price: 250,
    old: 500,
    save: 250,
    desc: "بدال ما تدفعها في جلسة عادية، خذ التجربة كاملة! بخار مغربي حار يطرد البرد وينظف بذمة، يليه مساج ملكي بزيوت دافئة يفك كل الشد والتعب من جسمك.",
    focus: "كامل الجسم في المساج الملكي (الظهر، الأكتاف، الرقبة، الأرجل والأقدام) ثم تنظيف الجسم كاملاً في الحمام المغربي.",
    features: [
      "حمام مغربي ملكي VIP ببخار حار وتنظيف بذمة",
      "مساج ملكي دافئ VIP بزيوت دافئة لفك الشد",
      "غرف مدفأة بالكامل وأدوات استخدام واحد",
    ],
  },
  {
    id: "pkg-stones",
    image: hotStones,
    alt: "أحجار بركانية ساخنة مع زيت دافئ",
    badge: "بطل ليالي الشتاء | خصم 50%",
    kicker: "دفء عميق لليالي الباردة",
    title: "مساج الأحجار الساخنة",
    price: 120,
    old: 240,
    save: 120,
    desc: "انسَ برد الليل؛ أحجار بركانية ملساء وساخنة مع زيوت دافئة تتغلغل حرارتها داخل العضلات المشدودة لتذيب التعب وتمنحك دفئاً عميقاً ونوماً مريحاً.",
    focus: "الظهر، الأكتاف، الرقبة وأسفل الظهر — الأحجار توضع على مواضع الشد مع تدليك زيوت دافئة.",
    features: [
      "أحجار بركانية ملساء وساخنة مع زيوت دافئة",
      "حرارة مريحة تذيب التعب والشد بعد الدوام",
      "دفء عميق يمنحك هدوءاً ونوماً مريحاً",
    ],
  },
  {
    id: "pkg-hammam",
    image: hammamRoyal,
    alt: "غرفة بخار الحمام المغربي الملكي",
    badge: "بخار حار ونظافة بذمة | خصم 50%",
    title: "الحمام المغربي الملكي الشامل VIP",
    price: 150,
    old: 300,
    save: 150,
    desc: "غرفة بخار حارة تطرد البرد، صابون بلدي وأعشاب مغربية، طين البحر الميت، تنظيف بشرة وحمام زيت للشعر مع حركات مساجية دافئة — بأدوات استخدام واحد وتعقيم كامل.",
    focus: "الجسم كاملاً (بشرة الظهر والأكتاف والأرجل) وفروة الشعر بزيت دافئ، مع حركات مساجية على الظهر والأكتاف.",
    features: [
      "صابون بلدي + أعشاب مغربية + طين البحر الميت",
      "تنظيف بشرة وحمام زيت للشعر وحركات مساجية دافئة",
      "أدوات استخدام واحد وتعقيم كامل بعد كل عميل",
    ],
  },
  {
    id: "pkg-beldi",
    image: beldiSoap,
    alt: "صابون بلدي مغربي وليفة نحاسية في جو دافئ",
    badge: "خيار سريع وموفر | خصم 50%",
    title: "باقة الحمام المغربي بالصابون البلدي",
    price: 100,
    old: 200,
    save: 100,
    desc: "تهيئة في غرفة البخار الحار وتنظيف كامل للجسم بالصابون البلدي المغربي لإزالة الجلد الميت وتدفئة الجسم بأفضل سعر في الحي.",
    focus: "الجسم كاملاً بالصابون البلدي، مع تركيز على الظهر والأكتاف والأرجل لإزالة الجلد الميت.",
    features: [
      "تهيئة دافئة في غرفة بخار حار تطرد البرد",
      "تنظيف كامل بالصابون البلدي المغربي الأصيل",
      "إزالة الجلد الميت وانتعاش بأفضل سعر في الحي",
    ],
  },
];

export const VIP_IMAGE = vipRoom;
export const WINTER_IMAGE = winterRest;

export type Service = {
  id: string;
  title: string;
  desc: string;
  price: number;
  old: number;
  save: number;
  tag: string;
  wide?: boolean;
  variants?: string[];
};

export const SERVICES: Service[] = [
  {
    id: "svc-thai-hammam",
    title: "المساج التايلندي + الحمام المغربي",
    desc: "بخار مغربي حار لتدفئة الجسم متبوع بجلسة ضغط وتمدد تايلندي لاستعادة النشاط.",
    price: 225,
    old: 450,
    save: 225,
    tag: "باقة مزدوجة",
    wide: true,
  },
  {
    id: "svc-thai",
    title: "المساج التايلندي",
    desc: "تقنيات ضغط وتمدد احترافية لفك الشد وتنشيط الجسم.",
    price: 125,
    old: 250,
    save: 125,
    tag: "المساج",
  },
  {
    id: "svc-shiatsu",
    title: "مساج الشياتسو",
    desc: "ضغط متوازن وهادئ لتخفيف التعب والشد اليومي.",
    price: 110,
    old: 220,
    save: 110,
    tag: "المساج",
  },
  {
    id: "svc-reflex",
    title: "مساج الرفلكسلوجي",
    desc: "تدليك مريح لنقاط القدمين لتخفيف إجهاد الوقوف والقيادة.",
    price: 120,
    old: 240,
    save: 120,
    tag: "المساج",
  },
  {
    id: "svc-herb",
    title: "حمام الأعشاب / طين البحر الميت / صنفرة الجسم",
    desc: "اختر نوع الحمام المفضل لديك عند الحجز:",
    price: 125,
    old: 250,
    save: 125,
    tag: "الحمام المغربي",
    variants: ["حمام الأعشاب", "حمام طين البحر الميت", "حمام صنفرة الجسم"],
  },
  {
    id: "svc-jacuzzi",
    title: "الجاكوزي الدافئ",
    desc: "استرخاء مائي دافئ مثالي قبل أو بعد جلستك في ليالي الشتاء.",
    price: 60,
    old: 120,
    save: 60,
    tag: "الاستجمام الدافئ",
  },
  {
    id: "svc-pedi",
    title: "بديكير اليدين والقدمين",
    desc: "عناية متكاملة وتنظيف متقن لليدين والقدمين بأدوات معقمة.",
    price: 140,
    old: 280,
    save: 140,
    tag: "العناية الشخصية",
  },
  {
    id: "svc-grooms",
    title: "الباقة الملكية الخاصة للعرسان VIP",
    desc: "تجربة تجهيز واسترخاء ملكية متكاملة (مساج + بودي كير + حمام مغربي + جاكوزي).",
    price: 400,
    old: 800,
    save: 400,
    tag: "باقة متكاملة",
    wide: true,
  },
];

export const PAINS = [
  {
    title: "زحمة المشاوير والوقوف الطويل",
    text: "القيادة اليومية والوقوف يضغطان على أسفل الظهر والرقبة والقدمين ويخليك ترجع البيت منهك ومشدود.",
    icon: "route" as const,
  },
  {
    title: "برد الشتاء وتيبّس الجسم",
    text: "برودة الليل تزيد من ثقل العضلات والخمول، وتخليك تكره فكرة المساج إذا ما كانت الغرفة مدفأة والزيوت دافئة.",
    icon: "snow" as const,
  },
  {
    title: "إحباط المراكز العادية ونقص الوقت",
    text: "كثير محلات في الحي تدخلها وتتفاجأ بغرفة باردة أو تدليك خفيف أو وقت ينقص من جلستك وتطلع بنفس التعب.",
    icon: "store" as const,
  },
];

export const GOLD_POINTS = [
  { icon: "droplet" as const, text: "غرف مدفأة مسبقاً وزيوت دافئة مع إمكانية ضبط حرارة الغرفة على راحتك." },
  { icon: "clock" as const, text: "دقائقك كاملة 100% تبدأ مع أول لمسة + نسألك بعد أول دقيقتين «الضغط مناسب أو نعدله؟»." },
  { icon: "target" as const, text: "وضوح تام للمناطق المشمولة («وين نركّز؟») وسعر نهائي موحّد بدون شروط مخفية." },
  { icon: "user" as const, text: "أخصائيون رجال احترافيون (الفلبين، إندونيسيا، الهند) بتعقيم صارم وأدوات استخدام واحد." },
  { icon: "trophy" as const, text: "خدمة 24 ساعة، وأكثر من 1,400 تقييم حقيقي على خرائط قوقل، ويثق بنا أكثر من 40,000 عميل في الشفا." },
];

export const GRAY_POINTS = [
  { icon: "snow" as const, text: "غرف باردة أو مكتومة وزيت بارد يخليك تندم على الجلسة في الشتاء." },
  { icon: "down" as const, text: "وقت ناقص وتدليك خفيف \"مسح زيت\" سريع بدون مهارة ولا فك شد حقيقي." },
  { icon: "alert" as const, text: "مفاجآت في المناطق غير المشمولة أو اختلاف السعر والشروط عند الوصول." },
  { icon: "shield" as const, text: "مستوى نظافة وتعقيم غير مضمون." },
  { icon: "clock" as const, text: "أوقات محدودة وتضطر تنتظر أو تلقاهم مقفلين عكس الموجود في الخريطة." },
];

/**
 * التقييمات — عدّل هذه المصفوفة بسهولة لإضافة مقتطفات حرفية من خرائط قوقل وفريشا.
 * كل عنصر: name | area | source | stars | text
 */
export type Review = {
  id: string;
  name: string;
  area: string;
  source: string;
  stars: number;
  text: string;
};

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "أبو فهد",
    area: "الشفا",
    source: "فريشا",
    stars: 5,
    text: "الغرفة كانت دافية قبل ما أدخل، والزيت دافي مو بارد. الجلسة كلها راحة وما نقصوا ولا دقيقة من الوقت.",
  },
  {
    id: "r2",
    name: "محمد العتيبي",
    area: "طريق ابن تيمية",
    source: "خرائط قوقل",
    stars: 5,
    text: "بعد دقيقتين سألني الأخصائي: الضغط مناسب أو نعدله؟ ضبطه على اللي أبغى بالضبط. فرق واضح عن مسح الزيت.",
  },
  {
    id: "r3",
    name: "سلطان الشمري",
    area: "الشفا",
    source: "فريشا",
    stars: 5,
    text: "المكان نظيف وأدوات استخدام واحد. جيت بعد منتصف الليل ولقيتهم فاتحين، والخدمة فعلاً 24 ساعة.",
  },
  {
    id: "r4",
    name: "أبو سعد",
    area: "حي الشفا",
    source: "خرائط قوقل",
    stars: 4,
    text: "كنت متردد بسبب برد الشتاء. الزيت الدافي والغرفة اللي تضبط حرارتها خلّوني أرتاح، وظهري فك بعد زحمة ابن تيمية.",
  },
  {
    id: "r5",
    name: "خالد الدوسري",
    area: "الشفا",
    source: "فريشا",
    stars: 5,
    text: "دقائقي كاملة من أول لمسة. الأخصائي فلبيني متمكن وسألني وين أبغى التركيز قبل ما يبدأ.",
  },
  {
    id: "r6",
    name: "عبدالرحمن",
    area: "ابن تيمية",
    source: "فريشا",
    stars: 5,
    text: "الحمام المغربي بخاره حار ينظف بذمة، وبعده المساج فك الشد. سعر العرض يستاهل مقارنة بالمحلات الثانية.",
  },
  {
    id: "r7",
    name: "نايف القحطاني",
    area: "الشفا",
    source: "خرائط قوقل",
    stars: 5,
    text: "الأحجار الساخنة ذوبت تعب الكتف والظهر. نمت مرتاح نفس الليلة. فرع الشفا مرتب وهادئ.",
  },
  {
    id: "r8",
    name: "أبو نايف",
    area: "الرياض",
    source: "فريشا",
    stars: 4,
    text: "وضّحوا لي المناطق المشمولة والسعر النهائي قبل الجلسة، ما فيه مفاجآت عند الوصول. هذا اللي يفرق.",
  },
  {
    id: "r9",
    name: "ماجد",
    area: "الشفا",
    source: "خرائط قوقل",
    stars: 5,
    text: "نظافة المكان تلفت، والتعقيم واضح بعد كل عميل. ما حسيت باستعجال والوقت كان كامل.",
  },
  {
    id: "r10",
    name: "فهد",
    area: "حي الشفا",
    source: "فريشا",
    stars: 5,
    text: "أحجزهم بعد الدوام دايم. الموقع على طريق ابن تيمية قريب، والغرف تبقى دافية طول الشتاء.",
  },
];
