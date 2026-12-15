import React, { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Flame,
  Award,
  Gem,
  Star,
  CreditCard,
  Car,
  ShieldCheck,
  Tag,
  ChevronDown,
  Users,
  BadgeCheck,
  Sparkles,
  Sun,
  Coffee,
  Navigation,
} from "lucide-react";
import { BrandLogo } from "./components/BrandLogo";
import { ShimmerBookingButtons } from "./components/ShimmerBookingButtons";
import { StickyBottomBar } from "./components/StickyBottomBar";
import { RoyalPackageCard } from "./components/RoyalPackageCard";
import { StandardPackageCard } from "./components/StandardPackageCard";
import { ExtraServicesAccordion } from "./components/ExtraServicesAccordion";
import { WinterJointRiskSection } from "./components/WinterJointRiskSection";
import { MAIN_PACKAGES, TRUST_PILLARS, GOOGLE_REVIEWS } from "./data/packages";

const ICON_MAP = {
  award: Award,
  gem: Gem,
  flame: Flame,
  clock: Clock,
};

const GoogleBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M12 5.04c1.66 0 3.15.57 4.32 1.68l3.24-3.24C17.61 1.63 15.04.6 12 .6 7.42.6 3.48 3.23 1.56 7.05l3.77 2.93C6.23 7.12 8.88 5.04 12 5.04z"
    />
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.74 2.91c2.19-2.02 3.68-5 3.68-8.73z"
    />
    <path
      fill="#FBBC05"
      d="M5.33 14.02c-.24-.7-.37-1.45-.37-2.22s.13-1.52.37-2.22L1.56 6.65C.57 8.63 0 10.75 0 13s.57 4.37 1.56 6.35l3.77-2.93z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.74-2.91c-1.07.72-2.44 1.15-4.19 1.15-3.12 0-5.77-2.08-6.67-4.94L1.56 17.3C3.48 21.12 7.42 24 12 24z"
    />
  </svg>
);

export type ThemeModel = "model-a" | "model-b";

export function App() {
  const [theme, setTheme] = useState<ThemeModel>(() => {
    if (typeof window !== "undefined") {
      const param = new URLSearchParams(window.location.search).get("model");
      if (param === "b" || param === "model-b") return "model-b";
    }
    return "model-a";
  });

  const isLight = theme === "model-a";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isLight ? "#faf8f3" : "#241b14");
    }
  }, [theme, isLight]);

  const pkgWinterComplete = MAIN_PACKAGES[0];
  const pkgRoyal = MAIN_PACKAGES[1];
  const pkgHotStones = MAIN_PACKAGES[2];
  const pkgMoroccan = MAIN_PACKAGES[3];
  const pkgThai = MAIN_PACKAGES[4];

  const handleScrollToMap = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("location");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={theme}
        className="min-h-screen page-texture pb-36 sm:pb-32 transition-colors duration-300"
        style={{
          backgroundColor: "var(--bg-page)",
          color: "var(--ink-heading)",
        }}
      >
        {/* COMPACT A/B PREVIEW SWITCHER BAR (Allows effortless instant comparison between Model A & Model B) */}
        <div
          className="relative z-50 px-3 py-1.5 text-center border-b transition-colors"
          style={{
            backgroundColor: isLight ? "#3f3e32" : "#18110c",
            borderColor: isLight
              ? "rgba(166,135,81,0.35)"
              : "rgba(218,174,102,0.28)",
          }}
        >
          <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-medium text-[#e8dec9]">
              معاينة التصميم:
            </span>
            <div className="inline-flex rounded-full p-0.5 bg-black/25 border border-white/15">
              <button
                type="button"
                onClick={() => setTheme("model-a")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  theme === "model-a"
                    ? "bg-[#faf8f3] text-[#4b3818] shadow-sm"
                    : "text-[#e5dac2] hover:text-white"
                }`}
              >
                <Sun className="h-3 w-3" />
                نموذج A (هوية درة المساج)
              </button>
              <button
                type="button"
                onClick={() => setTheme("model-b")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  theme === "model-b"
                    ? "bg-[#d99d45] text-[#22160a] shadow-sm"
                    : "text-[#e5dac2] hover:text-white"
                }`}
              >
                <Coffee className="h-3 w-3" />
                نموذج B (شتوي دافئ رجالي)
              </button>
            </div>
          </div>
        </div>

        {/* HEADER: Logo strictly at Top Right + Clickable Address -> Map CTA (NO menu links) */}
        <header
          className="relative z-40 border-b backdrop-blur-md transition-colors"
          style={{
            backgroundColor: "var(--bg-header)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-5 sm:py-3">
            {/* Arabic Logo strictly at Top Right */}
            <div className="flex flex-col">
              <BrandLogo theme={theme} />
            </div>

            {/* Clickable Branch Address directly linking to #location map */}
            <a
              href="#location"
              onClick={handleScrollToMap}
              className="group flex items-center gap-2 rounded-2xl px-3 py-1.5 sm:px-3.5 sm:py-2 transition-all cursor-pointer"
              style={{
                backgroundColor: "var(--bg-pill)",
                border: "1px solid var(--border-gold)",
                boxShadow: isLight
                  ? "0 3px 10px rgba(138,106,51,0.10)"
                  : "0 4px 12px rgba(0,0,0,0.32)",
              }}
              aria-label="اضغط للذهاب إلى موقع فرع حي الياسمين على الخريطة"
            >
              <span
                className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                style={{
                  backgroundColor: isLight ? "#efe3c8" : "#4b3522",
                  color: isLight ? "#74572e" : "#f7d68c",
                }}
              >
                <MapPin className="h-4 w-4" />
              </span>
              <div className="flex flex-col leading-tight text-right">
                <span
                  className="text-[11px] sm:text-xs font-bold"
                  style={{ color: "var(--ink-title)" }}
                >
                  طريق أنس بن مالك - حي الياسمين
                </span>
                <span
                  className="mt-0.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold underline underline-offset-2"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  <Navigation className="h-2.5 w-2.5" />
                  اضغط للذهاب للخريطة
                </span>
              </div>
            </a>
          </div>
        </header>

        {/* SECTION 1: COMPACT & DIRECT HERO HOOK */}
        <section
          className="relative overflow-hidden border-b transition-colors"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {/* Theme-matched editorial spa hero background */}
          <div className="absolute inset-0">
            <img
              key={theme}
              src={
                isLight
                  ? "/al-yasmin/images/hero-model-a-light.jpg"
                  : "/al-yasmin/images/hero-model-b-warm.jpg"
              }
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="سبا درة المساج والتدليك - فرع حي الياسمين الرياض"
              className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
                isLight ? "opacity-55" : "opacity-60"
              }`}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, var(--hero-overlay-top) 0%, var(--hero-overlay-mid) 58%, var(--hero-overlay-bot) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 75% 25%, var(--hero-radial), transparent 58%)",
              }}
            />
          </div>

          {/* Subtle warm atmospheric accents */}
          <div
            className="pointer-events-none absolute bottom-0 right-1/4 h-44 w-44 rounded-full blur-3xl steam-plume"
            style={{
              backgroundColor: isLight
                ? "rgba(185, 150, 90, 0.16)"
                : "rgba(226, 146, 63, 0.18)",
            }}
          />

          <div className="relative mx-auto max-w-4xl px-4 pt-5 pb-6 sm:pt-7 sm:pb-8 text-center">
            {/* Compact Status Badge (Address clickable -> Map) */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="badge-pulse inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-bold backdrop-blur-sm shadow-sm"
              style={{
                backgroundColor: "var(--bg-badge)",
                border: "1px solid var(--border-gold)",
                color: "var(--ink-title)",
              }}
            >
              <a
                href="#location"
                onClick={handleScrollToMap}
                className="inline-flex items-center gap-1 hover:underline underline-offset-2"
              >
                <MapPin
                  className="h-3.5 w-3.5"
                  style={{ color: isLight ? "#9c6223" : "#f5b041" }}
                />
                <span>حي الياسمين (اضغط لمشاهدة الخريطة)</span>
              </a>
              <span style={{ color: "var(--border-gold)" }}>|</span>
              <span className="inline-flex items-center gap-1">
                <Clock
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--brand-olive)" }}
                />
                مفتوح 24 ساعة
              </span>
              <span
                className="hidden sm:inline"
                style={{ color: "var(--border-gold)" }}
              >
                |
              </span>
              <span
                className="inline-flex items-center gap-1 font-extrabold"
                style={{ color: isLight ? "#a6451e" : "#fde047" }}
              >
                <Flame className="h-3.5 w-3.5 fill-current" />
                خصم 50% لفترة محدودة
              </span>
            </motion.div>

            {/* MAIN HOOK H1 (Updated per exact user prompt for BOTH models) */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="mt-4 font-display text-[26px] leading-[1.35] sm:text-4xl lg:text-[43px] font-bold"
              style={{
                color: "var(--ink-heading)",
                textShadow: isLight ? "none" : "0 4px 16px rgba(18,11,6,0.65)",
              }}
            >
              فخامة السبا الرجالي الاحترافي{" "}
              <span
                className="inline-block"
                style={{
                  color: isLight ? "#8a601e" : "#f5c76b",
                }}
              >
                بخصم 50%..
              </span>{" "}
              اطرد برد الشتاء بزيوت دافئة وبخار مغربي حار!
            </motion.h1>

            {/* REQUESTED TRUST METRICS STRIP (Replaces the removed long description in BOTH models!) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="mx-auto mt-4 max-w-2xl rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 shadow-sm"
              style={{
                background: "var(--bg-price-box)",
                border: "1px solid var(--border-gold)",
              }}
            >
              <div
                className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-2 text-[12px] sm:text-[14px] font-bold"
                style={{ color: "var(--ink-title)" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Users
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--brand-gold-dark)" }}
                  />
                  أكثر من 10 آلاف عميل
                </span>
                <span
                  className="hidden sm:inline font-normal"
                  style={{ color: "var(--border-gold)" }}
                >
                  |
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--brand-olive)" }}
                  />
                  الأفضل سعراً بالرياض
                </span>
                <span
                  className="hidden sm:inline font-normal"
                  style={{ color: "var(--border-gold)" }}
                >
                  |
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--brand-gold-dark)" }}
                  />
                  الأكثر احترافية
                </span>
              </div>
            </motion.div>

            {/* Quick Single-Line Icons Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 text-[11px] sm:text-[12.5px] font-bold"
              style={{ color: "var(--ink-body)" }}
            >
              <span
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <Flame
                  className="h-3.5 w-3.5"
                  style={{ color: isLight ? "#b4651a" : "#f59e0b" }}
                />
                زيوت دافئة وبخار حار
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--brand-gold)" }}
                />
                أخصائيون رجال (إندونيسيون، فلبينيون، هنود)
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <Tag
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--brand-olive)" }}
                />
                خصم 50% حقيقي
              </span>
            </motion.div>

            {/* Hero Dual Shimmer Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="mx-auto mt-5 max-w-lg"
            >
              <ShimmerBookingButtons
                packageName="عرض الشتاء بخصم 50% - فرع حي الياسمين"
                callLabel="اتصل للحجز الفوري"
                whatsappLabel="حجز واتساب"
                size="lg"
                customWhatsappMessage="مرحباً درة المساج – فرع حي الياسمين، شاهدت عرض خصم 50% للشتاء وأرغب في الحجز الفوري."
              />
            </motion.div>

            {/* Scroll Cue directly into Packages */}
            <a
              href="#packages"
              className="mt-4 inline-flex items-center gap-1 text-[11.5px] font-bold transition-opacity hover:opacity-80"
              style={{ color: "var(--brand-gold-dark)" }}
            >
              <span>تصفح باقات الشتاء بخصم 50%</span>
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        </section>

        {/* SECTION 2: WINTER PACKAGES (Starts immediately after Hero) */}
        <section
          id="packages"
          className="relative py-8 sm:py-12 px-4 scroll-mt-4"
        >
          <div className="mx-auto max-w-6xl">
            {/* Section Title */}
            <div className="mb-6 sm:mb-8 text-center">
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold mb-2.5 border"
                style={{
                  backgroundColor: "var(--bg-pill)",
                  borderColor: "var(--border-card)",
                  color: "var(--ink-title)",
                }}
              >
                <Flame
                  className="h-3.5 w-3.5"
                  style={{ color: isLight ? "#b4651a" : "#f59e0b" }}
                />
                عروض موسم الشتاء – فرع حي الياسمين
              </div>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold leading-snug"
                style={{ color: "var(--ink-heading)" }}
              >
                اختر باقتك الشتوية – جميع الأسعار شاملة خصم 50%
              </h2>
              <p
                className="mt-2 text-xs sm:text-sm max-w-2xl mx-auto"
                style={{ color: "var(--ink-muted)" }}
              >
                اضغط على اتصال مباشر أو واتساب أسفل الباقة المناسبة لك وسيتم
                تجهيز غرفتك المدفأة فوراً قبل وصولك.
              </p>
            </div>

            {/* Packages Grid in exact required order */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Package #1: Winter Complete Relief */}
              <div className="md:col-span-2">
                <StandardPackageCard
                  pkg={pkgWinterComplete}
                  index={0}
                  theme={theme}
                />
              </div>

              {/* Package #2: Special Full-Width Glowing Banner Card (Royal Comprehensive) */}
              <RoyalPackageCard pkg={pkgRoyal} theme={theme} />

              {/* Package #3: Hot Stones */}
              <StandardPackageCard pkg={pkgHotStones} index={2} theme={theme} />

              {/* Package #4: Moroccan Royal Bath */}
              <StandardPackageCard pkg={pkgMoroccan} index={3} theme={theme} />

              {/* Package #5: Thai + Moroccan Bath */}
              <div className="md:col-span-2">
                <StandardPackageCard pkg={pkgThai} index={4} theme={theme} />
              </div>
            </div>

            {/* Expandable Extra Services Accordion */}
            <ExtraServicesAccordion />
          </div>
        </section>

        {/* SPECIAL URGENCY SECTION: Cold + Work + Driving -> Joint Stiffness & Cartilage Danger */}
        <WinterJointRiskSection theme={theme} />

        {/* SECTION 3: TRUE LUXURY & PROFESSIONALISM AT COMPETITIVE PRICE */}
        <section
          className="relative py-12 sm:py-16 px-4 border-y transition-colors"
          style={{
            backgroundColor: "var(--bg-section-alt)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center">
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug"
                style={{ color: "var(--ink-heading)" }}
              >
                ليش أسعارنا الأفضل في الياسمين؟{" "}
                <span
                  className="block sm:inline"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  لأننا نراهن على الاحترافية والعميل الدائم!
                </span>
              </h2>
              <p
                className="mt-2.5 text-sm max-w-2xl mx-auto"
                style={{ color: "var(--ink-muted)" }}
              >
                أكثر من 10 آلاف عميل وثقة أكثر من 550 تقييم في جوجل هي دليلنا
                على الفخامة والاحترافية الحقيقية.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {TRUST_PILLARS.map((pillar, i) => {
                const Icon = ICON_MAP[pillar.iconName];
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    className="rounded-3xl p-5 transition-all"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      border: "1px solid var(--border-card)",
                      boxShadow: "var(--card-shadow)",
                    }}
                  >
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: "var(--bg-pill)",
                        borderColor: "var(--border-gold)",
                        color: "var(--brand-gold-dark)",
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className="font-display text-lg font-bold leading-snug"
                      style={{ color: "var(--ink-title)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="mt-2 text-[13px] leading-relaxed"
                      style={{ color: "var(--ink-body)" }}
                    >
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: GOOGLE REVIEWS (AL YASMIN BRANCH) */}
        <section className="relative py-12 sm:py-16 px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold mb-3 border"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    borderColor: "var(--border-card)",
                    color: "var(--ink-title)",
                  }}
                >
                  <GoogleBadgeIcon />
                  <span>أكثر من 550 تقييم إيجابي في جوجل</span>
                </div>
                <h2
                  className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold"
                  style={{ color: "var(--ink-heading)" }}
                >
                  آراء عملاء فرع حي الياسمين
                </h2>
              </div>

              <div
                className="flex items-center gap-2 rounded-2xl px-4 py-2.5 self-start sm:self-auto border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-card)",
                }}
              >
                <div className="flex items-center gap-0.5 text-[#eab308]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#eab308]" />
                  ))}
                </div>
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--ink-title)" }}
                >
                  4.9 / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {GOOGLE_REVIEWS.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="flex flex-col justify-between rounded-3xl p-5"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-card)",
                    boxShadow: "var(--card-shadow)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold border"
                          style={{
                            backgroundColor: "var(--review-avatar-bg)",
                            color: "var(--review-avatar-text)",
                            borderColor: "var(--border-gold)",
                          }}
                        >
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h3
                            className="text-sm font-bold"
                            style={{ color: "var(--ink-title)" }}
                          >
                            {review.name}
                          </h3>
                          <p
                            className="text-[11px]"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {review.role}
                          </p>
                        </div>
                      </div>
                      <GoogleBadgeIcon />
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(review.rating)].map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3.5 w-3.5 fill-[#eab308] text-[#eab308]"
                        />
                      ))}
                      <span
                        className="mr-2 text-[11px]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {review.date}
                      </span>
                    </div>

                    <p
                      className="text-[13.5px] leading-relaxed"
                      style={{ color: "var(--ink-body)" }}
                    >
                      "{review.text}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: BRANCH LOCATION & EMBEDDED MAP */}
        <section
          id="location"
          className="relative py-12 sm:py-16 px-4 border-t transition-colors scroll-mt-4"
          style={{
            backgroundColor: "var(--bg-section-alt)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-7">
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold"
                style={{ color: "var(--ink-heading)" }}
              >
                موقعنا في حي الياسمين – حياك بأي وقت (24 ساعة)
              </h2>
              <p className="mt-2 text-sm" style={{ color: "var(--ink-body)" }}>
                يسهل الوصول إلينا مباشرة عبر طريق أنس بن مالك — بانتظارك غرف
                دافئة وأخصائيون جاهزون لخدمتك.
              </p>
            </div>

            {/* Quick Branch Info Chips */}
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                className="flex items-center gap-3 rounded-2xl p-4 border"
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
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    العنوان
                  </p>
                  <p
                    className="text-sm font-bold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    طريق أنس بن مالك، حي الياسمين، الرياض
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl p-4 border"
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
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    طرق الدفع
                  </p>
                  <p
                    className="text-sm font-bold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    الدفع متاح عبر مدى و Apple Pay
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl p-4 border"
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
                  <Car className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    المواقف
                  </p>
                  <p
                    className="text-sm font-bold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    مواقف سيارات ميسّرة أمام الفرع
                  </p>
                </div>
              </div>
            </div>

            {/* Responsive Google Map Embed (Exact iframe provided by user) */}
            <div
              className="overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-gold)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d464613.319069906!2d46.99954001688452!3d24.527294124909872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2ee5944375a161%3A0xc8625f498542876f!2z2K_YsdipINin2YTZhdiz2KfYrCDZiNin2YTYqtiv2YTZitmDINin2YTYsdmK2KfYttmKIC0g2KfZhNmK2KfYs9mF2YrZhg!5e0!3m2!1sar!2ssa!4v1797304125086!5m2!1sar!2ssa"
                width="100%"
                height="350"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="موقع درة المساج والتدليك - فرع حي الياسمين الرياض"
              />
            </div>

            {/* Footer */}
            <footer
              className="mt-10 pt-6 text-center border-t"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex justify-center mb-3">
                <BrandLogo compact theme={theme} />
              </div>
              <p className="text-xs" style={{ color: "var(--ink-body)" }}>
                طريق أنس بن مالك، حي الياسمين، الرياض · خدمة رجالية احترافية على
                مدار 24 ساعة
              </p>
              <p
                className="mt-2 text-[11px]"
                style={{ color: "var(--ink-muted)" }}
              >
                © {new Date().getFullYear()} درة المساج والتدليك الرياضي – فرع
                حي الياسمين. جميع الحقوق محفوظة.
              </p>
            </footer>
          </div>
        </section>

        {/* MANDATORY FIXED STICKY BOTTOM BAR (Always fixed regardless of scroll) */}
        <StickyBottomBar />
      </div>
    </MotionConfig>
  );
}

export default App;
