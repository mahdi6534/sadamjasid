import type { MouseEvent } from "react";
import {
  Award,
  ChevronDown,
  Coffee,
  CreditCard,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Waves,
} from "lucide-react";
import {
  CUSTOMER_REVIEWS,
  GRID_PACKAGES,
  IRQAH_MAP_EMBED_SRC,
  PACKAGE_1_COLD_RELIEF,
  PACKAGE_2_ROYAL_VIP,
  TRUST_PILLARS,
  type TrustPillar,
} from "./data/irqahData";
import { BrandLogo } from "./components/BrandLogo";
import { BookingButtons, GoogleIcon } from "./components/BookingButtons";
import { PackageCard } from "./components/PackageCard";
import { RoyalFeaturedBanner } from "./components/RoyalFeaturedBanner";
import { ExtraServicesAccordion } from "./components/ExtraServicesAccordion";
import { WinterAwarenessSection } from "./components/WinterAwarenessSection";
import { StickyBottomBar } from "./components/StickyBottomBar";

const TRUST_ICONS: Record<TrustPillar["icon"], typeof ShieldCheck> = {
  shield: ShieldCheck,
  award: Award,
  flame: Flame,
  map: MapPin,
};

export function App() {
  const scrollToMap = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("irqah-map");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToPackages = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("packages");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-screen page-texture"
      style={{
        backgroundColor: "var(--bg-page)",
        color: "var(--ink-heading)",
      }}
    >
      {/* الشريط العلوي المدمج — بدون قائمة تنقل، مع زر الموقع الإجباري */}
      <header
        className="relative z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--bg-header)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-5 sm:py-2.5">
          <BrandLogo />

          <a
            href="#irqah-map"
            onClick={scrollToMap}
            className="group inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 transition-all hover:brightness-[0.98] active:scale-[0.98] cursor-pointer"
            style={{
              backgroundColor: "var(--bg-pill)",
              border: "1px solid var(--border-gold)",
              boxShadow: "0 3px 10px rgba(138, 106, 51, 0.12)",
            }}
            aria-label="الانتقال إلى موقع فرع عرقة على الخريطة"
          >
            <span
              className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105"
              style={{
                backgroundColor: "#ece0c3",
                color: "var(--brand-gold-dark)",
              }}
            >
              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <span
              className="font-display text-[10.5px] sm:text-xs font-extrabold leading-[1.3] text-right whitespace-nowrap"
              style={{ color: "var(--ink-title)" }}
            >
              موقع فرع عرقة
              <br className="sm:hidden" />{" "}
              <span className="sm:inline">على الخريطة</span>
            </span>
          </a>
        </div>
      </header>

      <main>
        {/* القسم الأول: الهوك القاتل (Hero Section) — مدمج ومباشر جداً */}
        <section
          className="relative overflow-hidden border-b"
          style={{ borderColor: "var(--border-subtle)" }}
          aria-labelledby="hero-heading"
        >
          {/* خلفية السبا الكريمية الدافئة */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/Irqah/images/hero-model-a-light.jpg"
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center opacity-65"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, var(--hero-overlay-top) 0%, var(--hero-overlay-mid) 60%, var(--hero-overlay-bot) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 75% 20%, var(--hero-radial), transparent 58%)",
              }}
            />
          </div>

          <div
            className="pointer-events-none absolute -bottom-8 right-1/4 h-40 w-40 rounded-full blur-3xl steam-plume"
            style={{ backgroundColor: "rgba(185, 150, 90, 0.2)" }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl px-3.5 pt-3.5 pb-4 sm:px-6 sm:pt-5 sm:pb-6 text-center">
            {/* شارة الحي */}
            <div
              className="badge-pulse inline-flex max-w-full flex-wrap min-[355px]:flex-nowrap items-center justify-center gap-x-1.5 min-[390px]:gap-x-2 sm:gap-x-2.5 gap-y-1 rounded-full px-2.5 py-1 sm:px-4 sm:py-1.5 text-[9.5px] min-[380px]:text-[10.5px] sm:text-xs font-display font-bold backdrop-blur-sm"
              style={{
                backgroundColor: "var(--bg-badge)",
                border: "1px solid var(--border-gold)",
                color: "var(--ink-title)",
              }}
            >
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#9c6223]" />
                <span>حي عرقة – غرب الرياض</span>
              </span>
              <span style={{ color: "var(--border-gold)" }} aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <Sparkles
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0"
                  style={{ color: "var(--brand-gold-dark)" }}
                />
                <span>خصوصية وهدوء تام</span>
              </span>
              <span
                className="hidden min-[355px]:inline"
                style={{ color: "var(--border-gold)" }}
                aria-hidden="true"
              >
                |
              </span>
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap font-extrabold text-[#9e3f1b]">
                <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                <span>خصم 50%</span>
              </span>
            </div>

            {/* العنوان الرئيسي H1 */}
            <h1
              id="hero-heading"
              className="mx-auto mt-3.5 sm:mt-4 max-w-4xl font-display text-[18.5px] min-[390px]:text-[20px] sm:text-[28px] lg:text-[33px] font-black leading-[1.46] sm:leading-[1.4] text-balance"
              style={{ color: "var(--ink-heading)" }}
            >
              <span className="block">
                اطرد برد ليالي الرياض{" "}
                <span style={{ color: "#8a5f1d" }}>
                  بغرف مدفأة، زيوت مساج دافئة، وبخار مغربي حار..
                </span>
              </span>{" "}
              <span className="mt-1 block text-[16.5px] min-[390px]:text-[18px] sm:text-[23px] lg:text-[27px] font-extrabold leading-[1.46]">
                مع خصوصية تامة ومهارة عالية من نخبة الأخصائيين الرجال.
              </span>
            </h1>

            {/* شريط مزايا سريع (سطر واحد مدمج) */}
            <div
              className="mx-auto mt-3.5 sm:mt-4 inline-flex max-w-full flex-wrap min-[380px]:flex-nowrap items-center justify-center gap-x-1.5 sm:gap-x-3.5 gap-y-1 rounded-2xl px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9.5px] min-[390px]:text-[10px] sm:text-[12.5px] font-display font-bold shadow-xs"
              style={{
                background: "var(--bg-price-box)",
                border: "1px solid var(--border-card)",
                color: "var(--ink-title)",
              }}
            >
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#b45b18]" />
                <span>غرف مدفأة وزيوت دافئة</span>
              </span>
              <span style={{ color: "var(--border-gold)" }} aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <Waves
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0"
                  style={{ color: "var(--brand-gold-dark)" }}
                />
                <span>بخار مغربي حار</span>
              </span>
              <span
                className="hidden min-[380px]:inline"
                style={{ color: "var(--border-gold)" }}
                aria-hidden="true"
              >
                |
              </span>
              <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <ShieldCheck
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0"
                  style={{ color: "var(--brand-olive)" }}
                />
                <span>خصوصية وتعقيم صارم</span>
              </span>
            </div>

            {/* الزران اللامعان */}
            <div className="mx-auto mt-3.5 sm:mt-4 max-w-lg">
              <BookingButtons
                whatsappMessage="أرغب بالحجز الفوري لباقات الشتاء (خصم 50%) - فرع عرقة"
                contextLabel="الحجز الفوري - فرع عرقة"
                callLabel="اتصل للحجز الفوري"
                whatsappLabel="حجز واتساب"
                size="lg"
              />
            </div>

            <a
              href="#packages"
              onClick={scrollToPackages}
              className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] font-display font-bold transition-opacity hover:opacity-75"
              style={{ color: "var(--brand-gold-dark)" }}
            >
              <span>تصفح باقات الشتاء بالأسفل</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* القسم الثاني: الباقات الشتوية المختارة لعملاء عرقة */}
        <section
          id="packages"
          className="relative px-3.5 pt-6 pb-7 sm:px-6 sm:pt-9 sm:pb-10 scroll-mt-3"
          aria-labelledby="packages-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-5 sm:mb-7 text-center">
              <div
                className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] sm:text-xs font-display font-bold border"
                style={{
                  backgroundColor: "var(--bg-pill)",
                  borderColor: "var(--border-card)",
                  color: "var(--ink-title)",
                }}
              >
                <Flame className="h-3.5 w-3.5 text-[#b45b18]" />
                <span>عروض موسم الشتاء · لعملاء عرقة وغرب الرياض</span>
              </div>
              <h2
                id="packages-heading"
                className="font-display text-xl sm:text-3xl lg:text-[34px] font-black leading-snug text-balance"
                style={{ color: "var(--ink-heading)" }}
              >
                باقات الدفء والاسترخاء – فرع عرقة{" "}
                <span
                  className="block sm:inline"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  (جميع الأسعار شاملة خصم 50%)
                </span>
              </h2>
              <p
                className="mx-auto mt-1.5 max-w-2xl text-xs sm:text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                احجز بالاتصال المباشر أو الواتساب أسفل أي باقة لنجهّز لك غرفتك
                المدفأة قبل وصولك.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* الباقة #1: الباقة الملكية المتكاملة لطرد البرد */}
              <div className="md:col-span-2">
                <PackageCard
                  pkg={PACKAGE_1_COLD_RELIEF}
                  featuredHorizontal
                  eagerImage
                />
              </div>

              {/* الباقة #2: المساج الملكي الشامل VIP — مستطيل كامل مضيء */}
              <RoyalFeaturedBanner pkg={PACKAGE_2_ROYAL_VIP} />

              {/* الباقات #3 إلى #6 */}
              {GRID_PACKAGES.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>

            {/* زر قابل للتوسيع لباقي الخدمات والباقات */}
            <ExtraServicesAccordion />
          </div>
        </section>

        {/* قسم الوعي بالمشكلة والحل الشتوي */}
        <WinterAwarenessSection />

        {/* القسم الثالث: لماذا يثق بنا عملاء حي عرقة؟ */}
        <section
          className="relative border-y px-3.5 py-10 sm:px-6 sm:py-14"
          style={{
            backgroundColor: "var(--bg-section-alt)",
            borderColor: "var(--border-subtle)",
          }}
          aria-labelledby="trust-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 sm:mb-9 text-center">
              <div
                className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] sm:text-xs font-display font-bold border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                  color: "var(--brand-gold-dark)",
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>لماذا يثق بنا عملاء حي عرقة؟</span>
              </div>
              <h2
                id="trust-heading"
                className="mx-auto max-w-3xl font-display text-xl sm:text-3xl lg:text-[34px] font-black leading-snug text-balance"
                style={{ color: "var(--ink-heading)" }}
              >
                فخامة وخصوصية حقيقية في عرقة..{" "}
                <span style={{ color: "var(--brand-gold-dark)" }}>
                  السعر المنافس لا يعني جودة أقل!
                </span>
              </h2>
              <p
                className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                نجمع بين الرقي والهدوء، والنظافة والتعقيم بأعلى المعايير،
                والاحترافية العالية بأسعار واضحة ترضيك من أول زيارة.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = TRUST_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.id}
                    className="spa-card rounded-3xl p-5 flex flex-col"
                  >
                    <div
                      className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: "var(--bg-pill)",
                        borderColor: "var(--border-gold)",
                        color: "var(--brand-gold-dark)",
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className="font-display text-base sm:text-[17px] font-extrabold leading-snug"
                      style={{ color: "var(--ink-title)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="mt-2 text-[13px] sm:text-[13.5px] leading-relaxed"
                      style={{ color: "var(--ink-body)" }}
                    >
                      {pillar.textBefore}
                      {pillar.textBold && (
                        <strong
                          className="font-bold"
                          style={{ color: "var(--ink-title)" }}
                        >
                          {pillar.textBold}
                        </strong>
                      )}
                      {pillar.textAfter}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* القسم الرابع: آراء عملائنا */}
        <section
          className="relative px-3.5 py-10 sm:px-6 sm:py-14"
          aria-labelledby="reviews-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3.5">
              <div>
                <div
                  className="mb-2.5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-display font-bold border"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    borderColor: "var(--border-card)",
                    color: "var(--ink-title)",
                  }}
                >
                  <GoogleIcon className="h-3.5 w-3.5" />
                  <span>تجارب عملائنا في غرب الرياض</span>
                </div>
                <h2
                  id="reviews-heading"
                  className="font-display text-xl sm:text-3xl lg:text-[34px] font-black leading-snug"
                  style={{ color: "var(--ink-heading)" }}
                >
                  آراء عملائنا
                </h2>
              </div>

              <div
                className="inline-flex items-center gap-2.5 self-start sm:self-auto rounded-2xl px-4 py-2 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                  boxShadow: "0 4px 14px rgba(82, 65, 34, 0.06)",
                }}
              >
                <div
                  className="flex items-center gap-0.5"
                  aria-label="تقييم 5 من 5 نجوم"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#e5a608] text-[#e5a608]"
                    />
                  ))}
                </div>
                <span
                  className="font-display text-xs sm:text-sm font-extrabold"
                  style={{ color: "var(--ink-title)" }}
                >
                  تقييمات 5 نجوم مختارة
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="spa-card flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-extrabold border"
                          style={{
                            backgroundColor: "var(--review-avatar-bg)",
                            color: "var(--review-avatar-text)",
                            borderColor: "var(--border-gold)",
                          }}
                          aria-hidden="true"
                        >
                          {review.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <h3
                            className="font-display text-sm font-extrabold leading-[1.45]"
                            style={{ color: "var(--ink-title)" }}
                          >
                            {review.name}
                          </h3>
                          <p
                            className="text-[11px] leading-[1.4]"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {review.neighborhood}
                          </p>
                        </div>
                      </div>
                      <GoogleIcon className="h-4.5 w-4.5 shrink-0" />
                    </div>

                    <div className="mb-3 flex items-center gap-1">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} نجوم`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-[#e5a608] text-[#e5a608]"
                          />
                        ))}
                      </div>
                      <span
                        className="mr-1.5 text-[11px]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {review.date}
                      </span>
                    </div>

                    <p
                      className="text-[13.5px] leading-relaxed"
                      style={{ color: "var(--ink-body)" }}
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div
                    className="mt-4 pt-3 text-[11px] font-display font-bold"
                    style={{
                      borderTop: "1px solid var(--border-subtle)",
                      color: "var(--brand-gold-dark)",
                    }}
                  >
                    الخدمة: {review.serviceTag}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* القسم الخامس: موقع فرع عرقة والخريطة المدمجة */}
        <section
          id="irqah-map"
          className="relative border-t px-3.5 pt-10 pb-36 sm:px-6 sm:pt-14 sm:pb-36 scroll-mt-2"
          style={{
            backgroundColor: "var(--bg-section-alt)",
            borderColor: "var(--border-subtle)",
          }}
          aria-labelledby="map-heading"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 sm:mb-7 text-center">
              <div
                className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] sm:text-xs font-display font-bold border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                  color: "var(--brand-gold-dark)",
                }}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>عرقة · السفارات · الخزامى · الدرعية · غرب الرياض</span>
              </div>
              <h2
                id="map-heading"
                className="font-display text-xl sm:text-3xl lg:text-[34px] font-black leading-snug text-balance"
                style={{ color: "var(--ink-heading)" }}
              >
                موقعنا في حي عرقة – راحتك أقرب مما تتخيل
              </h2>
              <p
                className="mt-2 text-xs sm:text-sm"
                style={{ color: "var(--ink-body)" }}
              >
                حي عرقة، الرياض | استقبال راقٍ وضيافة مميزة | الدفع متاح عبر مدى
                و Apple Pay.
              </p>
            </div>

            {/* تفاصيل سريعة */}
            <div className="mb-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                className="flex items-center gap-3 rounded-2xl p-3.5 sm:p-4 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                }}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    color: "var(--brand-gold-dark)",
                  }}
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p
                    className="text-[11px]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    الموقع
                  </p>
                  <p
                    className="font-display text-sm font-extrabold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    حي عرقة، الرياض
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl p-3.5 sm:p-4 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                }}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    color: "var(--brand-gold-dark)",
                  }}
                >
                  <Coffee className="h-5 w-5" />
                </span>
                <div>
                  <p
                    className="text-[11px]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    الاستقبال
                  </p>
                  <p
                    className="font-display text-sm font-extrabold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    استقبال راقٍ وضيافة مميزة
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl p-3.5 sm:p-4 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                }}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    color: "var(--brand-gold-dark)",
                  }}
                >
                  <CreditCard className="h-5 w-5" />
                </span>
                <div>
                  <p
                    className="text-[11px]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    طرق الدفع
                  </p>
                  <p
                    className="font-display text-sm font-extrabold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    مدى و Apple Pay
                  </p>
                </div>
              </div>
            </div>

            {/* الخريطة المدمجة */}
            <div
              className="overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-gold)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <iframe
                src={IRQAH_MAP_EMBED_SRC}
                width="100%"
                height="350"
                style={{ border: 0, display: "block", width: "100%", height: "350px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="موقع درة المساج والتدليك الرياضي - فرع حي عرقة، الرياض"
              />
            </div>

            {/* الفوتر */}
            <footer
              className="mt-9 pt-6 text-center border-t"
              style={{ borderColor: "var(--border-card)" }}
            >
              <div className="mb-2.5 flex justify-center">
                <BrandLogo compact />
              </div>
              <p
                className="text-xs sm:text-[13px] font-medium"
                style={{ color: "var(--ink-body)" }}
              >
                درة المساج والتدليك الرياضي – فرع حي عرقة، الرياض · مركز سبا
                رجالي بخصوصية تامة وتعقيم بأعلى المعايير
              </p>
              <p
                className="mt-1.5 text-[11px]"
                style={{ color: "var(--ink-muted)" }}
              >
                © {new Date().getFullYear()} درة المساج والتدليك الرياضي – فرع حي
                عرقة. جميع الحقوق محفوظة.
              </p>
            </footer>
          </div>
        </section>
      </main>

      {/* الشريط الثابت أسفل الشاشة */}
      <StickyBottomBar />
    </div>
  );
}

export default App;
