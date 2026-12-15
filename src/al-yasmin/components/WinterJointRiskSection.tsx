import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Briefcase,
  Car,
  Snowflake,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { ShimmerBookingButtons } from "./ShimmerBookingButtons";

interface WinterJointRiskSectionProps {
  theme: "model-a" | "model-b";
}

export const WinterJointRiskSection: React.FC<WinterJointRiskSectionProps> = ({
  theme,
}) => {
  const isLight = theme === "model-a";

  const threatFactors = [
    {
      icon: Snowflake,
      label: "برد الرياض القارس",
      desc: "البرودة تسبب انقباض الأوعية الدموية وقلة تدفق الدم للمفاصل، فتصبح العضلات أكثر عرضة للتيبّس والتشنج.",
    },
    {
      icon: Briefcase,
      label: "ساعات العمل الطويلة",
      desc: "الجلوس المستمر على المكتب أو الإجهاد الميداني يراكم الشد المزمن في الرقبة والكتفين وأسفل الظهر.",
    },
    {
      icon: Car,
      label: "القيادة اليومية بالسيارة",
      desc: "الزحام ووضعية القيادة تفرض ضغطاً متواصلاً على العمود الفقري ومفاصل الحوض والركبتين.",
    },
  ];

  return (
    <section
      id="joint-risk"
      className="relative py-10 sm:py-14 px-4 overflow-hidden"
      aria-labelledby="joint-risk-heading"
    >
      <div className="relative mx-auto max-w-5xl">
        <div
          className="relative overflow-hidden rounded-3xl transition-colors"
          style={{
            background: "var(--risk-bg)",
            border: "1px solid var(--risk-border)",
            boxShadow: "var(--card-shadow)",
          }}
        >
          {/* Top Warning Ribbon */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 text-center"
            style={{
              backgroundColor: "var(--risk-ribbon-bg)",
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <AlertTriangle
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--risk-accent-text)" }}
            />
            <span
              className="text-xs sm:text-sm font-bold"
              style={{ color: "var(--risk-ribbon-text)" }}
            >
              نصائح عامة لراحة العضلات والمفاصل في فصل الشتاء
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Image side */}
            <div className="relative lg:col-span-5 min-h-[220px] sm:min-h-[280px] overflow-hidden">
              <img
                src="/al-yasmin/images/joint-warmth-care.webp"
                alt="جلسة استرخاء بزيوت دافئة في درة المساج"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: isLight
                    ? "linear-gradient(to left, rgba(255,250,240,0.88) 0%, rgba(255,250,240,0.22) 55%, transparent 100%)"
                    : "linear-gradient(to left, rgba(46,32,21,0.92) 0%, rgba(46,32,21,0.38) 55%, transparent 100%)",
                }}
              />
              <div
                className="absolute bottom-4 right-4 left-4 rounded-2xl backdrop-blur-sm p-3.5"
                style={{
                  backgroundColor: isLight
                    ? "rgba(255,252,245,0.92)"
                    : "rgba(38,26,18,0.88)",
                  border: "1px solid var(--border-gold)",
                }}
              >
                <p
                  className="text-xs font-bold mb-1"
                  style={{ color: "var(--ink-title)" }}
                >
                  خذ وقتاً للاسترخاء عند الشعور بالشد
                </p>
                <p
                  className="text-[12px] leading-relaxed"
                  style={{ color: "var(--ink-body)" }}
                >
                  قد تساعد جلسات المساج والاسترخاء على تخفيف توتر العضلات.
                </p>
              </div>
            </div>

            {/* Content side */}
            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
              <h2
                id="joint-risk-heading"
                className="font-display text-2xl sm:text-3xl font-bold leading-snug"
                style={{ color: "var(--ink-heading)" }}
              >
                برد الشتاء والعمل والقيادة قد تزيد الشعور بالشد:{" "}
                <span style={{ color: "var(--risk-accent-text)" }}>
                  البرد + العمل + قيادة السيارة
                </span>
              </h2>

              <p
                className="mt-3 text-sm sm:text-[15px] leading-relaxed"
                style={{ color: "var(--ink-body)" }}
              >
                قد يشعر البعض بالشد وعدم الراحة مع{" "}
                <strong style={{ color: "var(--ink-title)" }}>
                  برد الشتاء
                </strong>{" "}
                مع{" "}
                <strong style={{ color: "var(--ink-title)" }}>
                  ساعات العمل الطويلة
                </strong>{" "}
                و{" "}
                <strong style={{ color: "var(--ink-title)" }}>
                  ركوب السيارة اليومي
                </strong>
                ، يدخل جسمك في حالة{" "}
                <strong style={{ color: "var(--risk-accent-text)" }}>
                  توتر في العضلات
                </strong>
                . تساعد الراحة والحركة المناسبة على تحسين الشعور بالراحة. إذا
                استمر الألم أو كان شديداً، استشر مختصاً صحياً.
              </p>

              {/* 3 Factors Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {threatFactors.map((factor, idx) => {
                  const Icon = factor.icon;
                  return (
                    <motion.div
                      key={factor.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: idx * 0.08, duration: 0.4 }}
                      className="rounded-2xl p-3.5"
                      style={{
                        backgroundColor: "var(--risk-factor-bg)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: "var(--risk-ribbon-bg)",
                            color: "var(--risk-accent-text)",
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span
                          className="text-[13px] font-bold"
                          style={{ color: "var(--ink-title)" }}
                        >
                          {factor.label}
                        </span>
                      </div>
                      <p
                        className="text-[11.5px] leading-relaxed"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {factor.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Solution Box */}
              <div
                className="mt-5 flex items-start gap-3 rounded-2xl p-4"
                style={{
                  backgroundColor: "var(--risk-solution-bg)",
                  border: "1px solid var(--risk-solution-border)",
                }}
              >
                <ShieldCheck
                  className="h-5 w-5 shrink-0 mt-0.5"
                  style={{ color: "var(--brand-olive)" }}
                />
                <div>
                  <h3
                    className="text-sm font-bold"
                    style={{ color: "var(--risk-solution-title)" }}
                  >
                    استمتع بجلسة استرخاء في درة المساج – فرع الياسمين
                  </h3>
                  <p
                    className="mt-1 text-xs sm:text-[13px] leading-relaxed"
                    style={{ color: "var(--risk-solution-text)" }}
                  >
                    جلسة المساج بالزيوت الدافئة والبخار المغربي الحار قد تساعد
                    على الاسترخاء وتخفيف توتر العضلات. وإذا استمر الألم أو كان
                    شديداً، استشر مختصاً صحياً.
                  </p>
                </div>
              </div>

              {/* Conversion Buttons */}
              <div className="mt-6">
                <div
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>احجز جلسة استرخاء بخصم 50%</span>
                </div>
                <ShimmerBookingButtons
                  packageName="جلسة استرخاء بالزيوت الدافئة"
                  callLabel="اتصل للحجز الفوري"
                  whatsappLabel="احجز عبر واتساب"
                  size="md"
                  customWhatsappMessage="مرحباً درة المساج – فرع حي الياسمين، أرغب في حجز جلسة استرخاء بالزيوت الدافئة بخصم 50%."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
