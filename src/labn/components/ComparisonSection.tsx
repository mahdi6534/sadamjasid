import {
  AlarmClock,
  AlertTriangle,
  Award,
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Snowflake,
  Sparkles,
  ThumbsDown,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import {
  COMPARISON_DURRAT,
  COMPARISON_OTHERS,
  type ComparisonPoint,
} from "../data/labanData";

const POINT_ICONS: Record<ComparisonPoint["icon"], typeof Flame> = {
  flame: Flame,
  award: Award,
  clock: Clock,
  sparkles: Sparkles,
  trophy: Trophy,
  snowflake: Snowflake,
  thumbsDown: ThumbsDown,
  alarmClock: AlarmClock,
  alertTriangle: AlertTriangle,
  banknote: Banknote,
};

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="relative border-y px-3.5 py-10 sm:px-6 sm:py-14"
      style={{
        backgroundColor: "var(--bg-section-alt)",
        borderColor: "var(--border-subtle)",
      }}
      aria-labelledby="comparison-heading"
    >
      <div className="mx-auto max-w-5xl">
        {/* ترويسة القسم */}
        <div className="mb-7 sm:mb-9 text-center">
          <div
            className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] sm:text-xs font-display font-bold border"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-card)",
              color: "var(--brand-gold-dark)",
            }}
          >
            <Trophy className="h-3.5 w-3.5" />
            <span>ليش درة المساج غير عن أي محل ثاني في لبن؟</span>
          </div>
          <h2
            id="comparison-heading"
            className="mx-auto max-w-3xl font-display text-xl sm:text-3xl lg:text-[33px] font-black leading-[1.38]"
            style={{ color: "var(--ink-heading)" }}
          >
            <span className="block">فلوسك وحدة.. بس الفرق شاسع!</span>{" "}
            <span
              className="block mt-0.5"
              style={{ color: "var(--brand-gold-dark)" }}
            >
              ليش أكثر من 15,000 عميل يختارون درة المساج؟
            </span>
          </h2>
        </div>

        {/* البطاقتان المتقابلتان */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          {/* وسام المقارنة بين البطاقتين على الشاشات المتوسطة والكبيرة */}
          <div
            className="pointer-events-none hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full font-display text-[11px] font-black shadow-md"
            style={{
              backgroundColor: "#fffaf0",
              border: "1.5px solid var(--border-gold)",
              color: "var(--brand-gold-dark)",
            }}
            aria-hidden="true"
          >
            مقابل
          </div>

          {/* العمود الأيمن: درة المساج – فرع لبن */}
          <article
            className="relative flex flex-col overflow-hidden rounded-3xl"
            style={{
              background:
                "linear-gradient(160deg, #fffdf8 0%, #faf1de 58%, #fff9ec 100%)",
              border: "2px solid #b9965a",
              boxShadow:
                "0 0 0 1px rgba(185, 150, 90, 0.25), 0 16px 38px rgba(138, 106, 51, 0.18)",
            }}
            aria-label="مميزات درة المساج – فرع لبن"
          >
            <div
              className="flex items-center justify-between gap-2 px-5 py-3.5 sm:px-6 sm:py-4"
              style={{
                background:
                  "linear-gradient(to left, #855e20 0%, #c29542 52%, #765219 100%)",
                color: "#fffaf0",
                borderBottom: "1px solid var(--border-gold)",
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "rgba(255, 250, 240, 0.18)",
                    border: "1px solid rgba(255, 240, 200, 0.45)",
                  }}
                >
                  <CheckCircle2 className="h-5 w-5 text-[#e6ffec]" />
                </span>
                <h3 className="font-display text-base sm:text-lg font-black leading-snug">
                  درة المساج – فرع لبن
                </h3>
              </div>
              <span
                className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-display font-extrabold"
                style={{
                  backgroundColor: "rgba(255, 250, 240, 0.95)",
                  color: "#5d431a",
                }}
              >
                <Crown className="h-3 w-3 text-[#9b712b]" />
                <span>الاختيار الأضمن</span>
              </span>
            </div>

            <ul className="flex-1 p-4 sm:p-6 space-y-3">
              {COMPARISON_DURRAT.map((item) => {
                const Icon = POINT_ICONS[item.icon];
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl p-3 sm:p-3.5 md:min-h-[70px]"
                    style={{
                      backgroundColor: "rgba(255, 253, 248, 0.92)",
                      border: "1px solid #e3d3b1",
                      boxShadow: "0 3px 10px rgba(82, 65, 34, 0.04)",
                    }}
                  >
                    <span
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: "#f3e6c9",
                        borderColor: "#d5b67c",
                        color: "var(--brand-gold-dark)",
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className="flex-1 text-[13.5px] sm:text-[14px] font-bold leading-[1.6]"
                      style={{ color: "var(--ink-title)" }}
                    >
                      {item.text}
                    </span>
                    <span
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "#e3f0e0",
                        color: "#2f6430",
                      }}
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  </li>
                );
              })}
            </ul>

            <div
              className="px-5 py-3 text-center font-display text-xs sm:text-[13px] font-extrabold"
              style={{
                backgroundColor: "#f1e3c4",
                borderTop: "1px solid #dcc494",
                color: "#5b4118",
              }}
            >
              المساج الملكي الدافئ بـ 140 ريال فقط · مفتوح 24 ساعة
            </div>
          </article>

          {/* العمود الأيسر: المحلات العادية */}
          <article
            className="relative flex flex-col overflow-hidden rounded-3xl"
            style={{
              backgroundColor: "#ece8df",
              border: "1px solid #cfc8ba",
              boxShadow: "0 6px 18px rgba(70, 62, 48, 0.05)",
            }}
            aria-label="المحلات العادية"
          >
            <div
              className="flex items-center justify-between gap-2 px-5 py-3.5 sm:px-6 sm:py-4"
              style={{
                backgroundColor: "#e0dbd0",
                borderBottom: "1px solid #cfc8ba",
                color: "#5d564b",
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "rgba(154, 82, 72, 0.12)",
                    border: "1px solid rgba(154, 82, 72, 0.25)",
                  }}
                >
                  <XCircle className="h-5 w-5 text-[#9a5248]" />
                </span>
                <h3 className="font-display text-base sm:text-lg font-extrabold leading-snug">
                  المحلات العادية
                </h3>
              </div>
              <span
                className="inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-display font-bold"
                style={{
                  backgroundColor: "#d5cfc3",
                  color: "#635c50",
                }}
              >
                تجربة غير مضمونة
              </span>
            </div>

            <ul className="flex-1 p-4 sm:p-6 space-y-3">
              {COMPARISON_OTHERS.map((item) => {
                const Icon = POINT_ICONS[item.icon];
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl p-3 sm:p-3.5 md:min-h-[70px]"
                    style={{
                      backgroundColor: "rgba(246, 243, 237, 0.72)",
                      border: "1px solid #d9d3c7",
                    }}
                  >
                    <span
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "#e3ded4",
                        color: "#7a7265",
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className="flex-1 text-[13.5px] sm:text-[14px] font-medium leading-[1.6]"
                      style={{ color: "#655e52" }}
                    >
                      {item.text}
                    </span>
                    <span
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "rgba(154, 82, 72, 0.13)",
                        color: "#9a5248",
                      }}
                      aria-hidden="true"
                    >
                      <X className="h-3 w-3 stroke-[2.75]" />
                    </span>
                  </li>
                );
              })}
            </ul>

            <div
              className="px-5 py-3 text-center font-display text-xs sm:text-[13px] font-bold"
              style={{
                backgroundColor: "#e2ddd2",
                borderTop: "1px solid #cfc8ba",
                color: "#6d665a",
              }}
            >
              نفس السعر تقريباً.. بدون الدفء ولا الاحترافية
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
