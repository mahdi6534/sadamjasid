import {
  ArrowLeft,
  Banknote,
  Car,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { WINTER_FACTORS, type WinterFactor } from "../data/labanData";
import { BookingButtons } from "./BookingButtons";

const FACTOR_ICONS: Record<WinterFactor["icon"], typeof Snowflake> = {
  car: Car,
  snowflake: Snowflake,
  banknote: Banknote,
};

export function WinterAwarenessSection() {
  return (
    <section
      id="winter-awareness"
      className="relative overflow-hidden px-3.5 pt-1 pb-10 sm:px-6 sm:pt-2 sm:pb-14"
      aria-labelledby="winter-awareness-heading"
    >
      <div className="relative mx-auto max-w-6xl">
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "var(--risk-bg)",
            border: "1.5px solid var(--risk-border)",
            boxShadow: "0 14px 36px rgba(82, 65, 34, 0.1)",
          }}
        >
          {/* الشريط العلوي الدافئ */}
          <div
            className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-4 text-center"
            style={{
              backgroundColor: "var(--risk-ribbon-bg)",
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <Snowflake
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0"
              style={{ color: "var(--risk-accent-text)" }}
              aria-hidden="true"
            />
            <span
              className="font-display text-[11px] min-[390px]:text-[11.5px] sm:text-[13.5px] font-extrabold leading-snug"
              style={{ color: "var(--risk-ribbon-text)" }}
            >
              الوعي بالمشكلة والحل الشتوي · لسكان ظهرة لبن
            </span>
          </div>

          {/* التخطيط الرئيسي: الصورة الجانبية + المحتوى */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* الصورة الجانبية الدافئة + الملاحظة أسفلها */}
            <div className="relative lg:col-span-5 aspect-[4/4.35] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[540px] overflow-hidden">
              <img
                src="/dhahrat-laban/images/winter-fatigue-care.jpg"
                alt="رجل سعودي يشعر بإجهاد في الظهر والرقبة في غرفة دافئة بجانب نافذة باردة في ليالي الشتاء"
                loading="lazy"
                decoding="async"
                className="winter-awareness-photo h-full w-full object-cover object-[center_20%] lg:object-[55%_18%]"
              />

              {/* تظليل سفلي ناعم لإبراز بطاقة الملاحظة */}
              <div
                className="winter-awareness-photo pointer-events-none absolute inset-x-0 bottom-0 h-32 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(to top, rgba(46, 34, 18, 0.24) 0%, transparent 100%)",
                }}
                aria-hidden="true"
              />

              {/* الملاحظة الجانبية أسفل الصورة */}
              <div
                className="absolute bottom-3 right-3 left-3 sm:bottom-4 sm:right-4 sm:left-4 lg:left-7 rounded-2xl p-3 sm:p-3.5 backdrop-blur-md"
                style={{
                  backgroundColor: "rgba(255, 252, 245, 0.94)",
                  border: "1px solid var(--border-gold)",
                  boxShadow: "0 8px 22px rgba(62, 46, 20, 0.14)",
                }}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: "var(--risk-ribbon-bg)",
                      borderColor: "var(--border-card)",
                      color: "var(--risk-accent-text)",
                    }}
                    aria-hidden="true"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p
                      className="font-display text-xs sm:text-[13px] font-extrabold leading-snug"
                      style={{ color: "var(--ink-title)" }}
                    >
                      راحتك الصح في مكانك 24 ساعة
                    </p>
                    <p
                      className="mt-0.5 text-[11.5px] sm:text-xs leading-relaxed"
                      style={{ color: "var(--ink-body)" }}
                    >
                      جلسة واحدة بيد أخصائي محترف تفرق معك في راحتك ونشاطك{" "}
                      <span className="whitespace-nowrap">طوال الأسبوع.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* عمود النصوص والبطاقات الثلاث وصندوق الحل والحجز */}
            <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
              <h2
                id="winter-awareness-heading"
                className="font-display text-[18px] min-[390px]:text-[19.5px] sm:text-[25px] lg:text-[24px] xl:text-[28px] font-black leading-[1.4]"
                style={{ color: "var(--ink-heading)" }}
              >
                <span
                  className="block"
                  style={{ color: "var(--risk-accent-text)" }}
                >
                  زحمة المعلّق + برد الشتاء{" "}
                  <span className="whitespace-nowrap">+ إرهاق الدوام..</span>
                </span>{" "}
                <span className="block mt-0.5">
                  لا تترك التعب يتراكم في جسمك!
                </span>
              </h2>

              <p
                className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.72] text-pretty"
                style={{ color: "var(--ink-body)" }}
              >
                بين مشوار الدوام اليومي وزحمة الطريق، وبرد ليالي الشتاء، جسمك
                يجمع شداً وتعباً في الظهر والرقبة ما يروح بالنوم العادي. والأسوأ
                إنك تضيع وقتك وفلوسك في محل عادي ما يعطيك إلا &apos;مسح زيت&apos;
                في غرفة باردة!
              </p>

              {/* البطاقات الثلاث: مثلث معاناة عميل ظهرة لبن */}
              <div
                className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3"
                aria-label="مثلث معاناة عميل ظهرة لبن"
              >
                {WINTER_FACTORS.map((factor) => {
                  const Icon = FACTOR_ICONS[factor.icon];
                  return (
                    <div
                      key={factor.id}
                      className="rounded-2xl border border-[#e5dac2] p-3.5 lg:p-3 xl:p-3.5 transition-colors hover:border-[#c9a558]"
                      style={{
                        backgroundColor: "var(--risk-factor-bg)",
                        boxShadow: "0 4px 14px rgba(82, 65, 34, 0.05)",
                      }}
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: "var(--risk-ribbon-bg)",
                            color: "var(--risk-accent-text)",
                          }}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3
                          className="font-display text-[12.5px] sm:text-[13px] lg:text-[12px] xl:text-[12.5px] font-extrabold leading-[1.35]"
                          style={{ color: "var(--ink-title)" }}
                        >
                          {factor.title}
                        </h3>
                      </div>
                      <p
                        className="text-[12px] sm:text-[11.5px] lg:text-[12px] leading-[1.65]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {factor.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* صندوق الحل (الإنقاذ) */}
              <div
                className="mt-4 sm:mt-5 flex items-start gap-2.5 sm:gap-3 rounded-2xl p-3.5 sm:p-4"
                style={{
                  backgroundColor: "var(--risk-solution-bg)",
                  border: "1px solid var(--risk-solution-border)",
                }}
              >
                <span
                  className="mt-0.5 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.72)",
                    borderColor: "var(--risk-solution-border)",
                    color: "var(--brand-olive)",
                  }}
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <h3
                    className="font-display text-[13px] min-[390px]:text-[13.5px] sm:text-[15px] font-extrabold leading-snug"
                    style={{ color: "var(--risk-solution-title)" }}
                  >
                    خذ المساج الصح عندك في ظهرة لبن – درة المساج{" "}
                    <span className="whitespace-nowrap">(مفتوح 24 ساعة)</span>
                  </h3>
                  <p
                    className="mt-1 text-[12.5px] sm:text-[13.5px] leading-[1.65]"
                    style={{ color: "var(--risk-solution-text)" }}
                  >
                    في فرعنا بلبن، غرف مدفأة 100%، زيوت مساج دافئة، وبخار مغربي
                    حار يطرد البرد، على يد أخصائيين رجال احترافيين من الفلبين،
                    إندونيسيا، والهند يفكون الشد صح.. بأي وقت على مدار 24 ساعة
                    وبخصم 50%.
                  </p>
                </div>
              </div>

              {/* شريط الحجز أسفل القسم */}
              <div className="mt-5">
                <div
                  className="mb-2 flex items-center gap-1.5 font-display text-[11.5px] sm:text-[12.5px] font-extrabold leading-snug"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    لا تطلع برا لبن.. احجز المساج الملكي الدافئ بـ 140 ريال الآن
                  </span>
                </div>
                <BookingButtons
                  whatsappMessage="أرغب بحجز عرض المساج الملكي الدافئ بـ 140 ريال في فرع ظهرة لبن"
                  contextLabel="عرض المساج الملكي الدافئ بـ 140 ريال - فرع ظهرة لبن"
                  callLabel="اتصل للحجز الفوري"
                  whatsappLabel="احجز عبر واتساب"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
