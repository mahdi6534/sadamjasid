import React, { useState } from "react";
import { Check, Flame, Sparkles, Clock } from "lucide-react";
import { SpaPackage } from "../data/packages";
import { ShimmerBookingButtons } from "./ShimmerBookingButtons";

interface RoyalPackageCardProps {
  pkg: SpaPackage;
  theme: "model-a" | "model-b";
}

export const RoyalPackageCard: React.FC<RoyalPackageCardProps> = ({
  pkg,
  theme,
}) => {
  const isLight = theme === "model-a";
  const tiers = pkg.tiers || [];
  const [selectedTierId, setSelectedTierId] = useState(tiers[0]?.id || "60m");
  const selectedTier = tiers.find((t) => t.id === selectedTierId) || tiers[0];

  const whatsappMessage = selectedTier
    ? `مرحباً درة المساج – فرع حي الياسمين، أرغب في حجز باقة: المساج الملكي الشامل VIP (${selectedTier.label} بسعر ${selectedTier.price} ريال بدلاً من ${selectedTier.oldPrice} ريال - خصم 50%).`
    : undefined;

  return (
    <article
      className="royal-glow-card col-span-full overflow-hidden rounded-3xl my-2"
      aria-label="المساج الملكي الشامل VIP - الأكثر طلباً في فرع الياسمين"
    >
      {/* Animated shimmer wash layer */}
      <div className="royal-glow-shimmer-bg pointer-events-none absolute inset-0" />

      {/* Highlighted Top Ribbon */}
      <div
        className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
        style={{
          background: isLight
            ? "linear-gradient(to left, #8c6628, #c49a4c, #7d5920)"
            : "linear-gradient(to left, #c9862a, #e8be66, #b3711c)",
          color: isLight ? "#fff9ed" : "#1f1407",
          borderBottom: "1px solid var(--border-gold)",
        }}
      >
        <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
          <Flame className="h-4 w-4 shrink-0 fill-current" />
          <span>الأكثر طلباً في فرع الياسمين | خصم 50%</span>
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-bold"
          style={{
            backgroundColor: isLight ? "rgba(255,250,240,0.94)" : "#24180c",
            color: isLight ? "#614920" : "#f7df99",
          }}
        >
          <Sparkles className="h-3 w-3" />
          الأيقونة الذهبية
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Hero image for royal package */}
        <div className="relative lg:col-span-5 min-h-[220px] sm:min-h-[280px] overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isLight
                ? "linear-gradient(to left, rgba(255,248,234,0.88) 0%, rgba(255,248,234,0.18) 55%, transparent 100%)"
                : "linear-gradient(to left, rgba(54,38,25,0.92) 0%, rgba(54,38,25,0.28) 55%, transparent 100%)",
            }}
          />
          <div
            className="absolute top-3 right-3 rounded-xl px-3 py-1.5 backdrop-blur-sm shadow-sm"
            style={{
              backgroundColor: isLight
                ? "rgba(255,250,240,0.92)"
                : "rgba(38,27,18,0.88)",
              border: "1px solid var(--border-gold)",
            }}
          >
            <span
              className="text-xs font-bold"
              style={{ color: "var(--ink-title)" }}
            >
              خصم 50% حقيقي
            </span>
          </div>
        </div>

        {/* Details & interactive durations */}
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold"
              style={{ color: "var(--ink-title)" }}
            >
              {pkg.title}
            </h3>
            <p
              className="mt-2.5 text-sm sm:text-[15px] leading-relaxed"
              style={{ color: "var(--ink-body)" }}
            >
              {pkg.description}
            </p>

            {/* Features list */}
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pkg.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-xs sm:text-[13px]"
                  style={{ color: "var(--ink-body)" }}
                >
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--brand-olive-bg)",
                      color: "var(--brand-olive)",
                    }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Interactive Tiers Selector */}
            <div className="mt-5">
              <div
                className="mb-2 flex items-center gap-1.5 text-xs font-bold"
                style={{ color: "var(--brand-gold-dark)" }}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>اختر المدة المناسبة لك (الأسعار بعد خصم 50%):</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {tiers.map((tier) => {
                  const isActive = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className="group relative rounded-2xl p-3 text-right transition-all cursor-pointer"
                      style={{
                        border: isActive
                          ? isLight
                            ? "1.5px solid #8c6628"
                            : "1.5px solid #f7df99"
                          : "1px solid var(--border-card)",
                        background: isActive
                          ? isLight
                            ? "linear-gradient(180deg, #f3e4c3 0%, #ead6aa 100%)"
                            : "linear-gradient(180deg, #543b24 0%, #3d2b1b 100%)"
                          : isLight
                          ? "rgba(255,253,248,0.88)"
                          : "rgba(38,28,20,0.72)",
                        boxShadow: isActive
                          ? isLight
                            ? "0 4px 16px rgba(140,102,40,0.18)"
                            : "0 0 20px rgba(231,194,108,0.28)"
                          : "none",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs font-bold"
                          style={{
                            color: isActive
                              ? isLight
                                ? "#4e3916"
                                : "#ffe7a3"
                              : "var(--ink-title)",
                          }}
                        >
                          {tier.label}
                        </span>
                        <span
                          className="text-[10px]"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {tier.duration}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline gap-2">
                        <span
                          className="font-display text-2xl font-bold"
                          style={{ color: "var(--ink-price)" }}
                        >
                          {tier.price}{" "}
                          <span
                            className="text-xs font-medium"
                            style={{ color: "var(--brand-gold-dark)" }}
                          >
                            ريال
                          </span>
                        </span>
                        <span
                          className="price-old text-xs"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {tier.oldPrice} ريال
                        </span>
                      </div>

                      <div
                        className="mt-1 text-[10px] font-bold"
                        style={{
                          color: isLight ? "#3a6134" : "#86efac",
                        }}
                      >
                        وفّر {tier.oldPrice - tier.price} ريال
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dual Shimmer Buttons */}
          <div
            className="mt-6 pt-4"
            style={{ borderTop: "1px solid var(--border-subtle)" }}
          >
            <ShimmerBookingButtons
              packageName={`المساج الملكي الشامل VIP - ${selectedTier?.label || ""}`}
              callLabel="اتصل للحجز الآن"
              whatsappLabel="حجز واتساب"
              size="lg"
              customWhatsappMessage={whatsappMessage}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
