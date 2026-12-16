import { useState } from "react";
import { Check, Clock, Crown, Flame, Sparkles } from "lucide-react";
import type { SpaPackage } from "../data/labanData";
import { BookingButtons } from "./BookingButtons";

interface RoyalFeaturedBannerProps {
  pkg: SpaPackage;
  eagerImage?: boolean;
}

export function RoyalFeaturedBanner({
  pkg,
  eagerImage = false,
}: RoyalFeaturedBannerProps) {
  const tiers = pkg.tiers ?? [];
  const [selectedId, setSelectedId] = useState<string>(
    tiers.find((t) => t.id === "60m")?.id ?? tiers[0]?.id ?? "60m"
  );

  const selectedTier = tiers.find((t) => t.id === selectedId) ?? tiers[0];
  const displayPrice = selectedTier?.price ?? pkg.price ?? 140;
  const displayOldPrice = selectedTier?.oldPrice ?? pkg.oldPrice ?? 280;
  const displaySaved = displayOldPrice - displayPrice;

  const whatsappMessage = selectedTier
    ? `أرغب بحجز باقة ${pkg.title} (${selectedTier.label} - ${selectedTier.price} ريال) - فرع ظهرة لبن`
    : pkg.whatsappMessage;

  return (
    <article
      className="royal-glow-card col-span-full overflow-hidden rounded-3xl"
      aria-label={`${pkg.title} - العرض الأقوى والأكثر طلباً في لبن`}
    >
      {/* طبقة اللمعان الذهبي المتحركة */}
      <div
        className="royal-glow-shimmer-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* الشريط الذهبي العلوي */}
      <div
        className="relative z-10 flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6"
        style={{
          background:
            "linear-gradient(to left, #855e20 0%, #c29542 50%, #765219 100%)",
          color: "#fffaf0",
          borderBottom: "1px solid var(--border-gold)",
        }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 font-display text-[11px] min-[390px]:text-xs sm:text-sm font-extrabold leading-snug">
          <Flame className="h-4 w-4 shrink-0 fill-[#ffe29a] text-[#ffe29a]" />
          <span>{pkg.badge}</span>
        </div>
        <span
          className="hidden min-[430px]:inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-display font-bold shadow-xs"
          style={{
            backgroundColor: "rgba(255, 250, 240, 0.95)",
            color: "#5d431a",
          }}
        >
          <Crown className="h-3 w-3 text-[#9b712b]" />
          <span>العرض الأول</span>
        </span>
      </div>

      {/* المحتوى الرئيسي بعرض كامل */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
        {/* صورة الجناح الملكي */}
        <div className="relative aspect-[16/9] lg:aspect-auto lg:col-span-5 lg:min-h-[400px] overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.imageAlt}
            loading={eagerImage ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(to top, rgba(252,245,230,1) 0%, rgba(252,245,230,0.3) 20%, transparent 46%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, rgba(248,239,220,1) 0%, rgba(248,239,220,0.9) 4%, rgba(248,239,220,0.18) 32%, transparent 58%)",
            }}
          />

          <div
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 backdrop-blur-sm shadow-sm"
            style={{
              backgroundColor: "rgba(255, 250, 240, 0.94)",
              border: "1px solid var(--border-gold)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#9a6f28]" />
            <span
              className="text-xs font-display font-extrabold"
              style={{ color: "var(--ink-title)" }}
            >
              خصم 50% حقيقي
            </span>
          </div>

          <div
            className="absolute bottom-3 left-3 lg:bottom-4 lg:right-3.5 lg:left-auto rounded-xl px-3 py-1 text-[11.5px] font-display font-extrabold text-white shadow-md"
            style={{
              background: "linear-gradient(135deg, #983620 0%, #b9482c 100%)",
            }}
          >
            وفّر {displaySaved} ريال فوراً
          </div>
        </div>

        {/* التفاصيل والسعر البارز وخيارات المدة */}
        <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <h3
              className="font-display text-[17.5px] min-[390px]:text-[19.5px] sm:text-[28px] lg:text-3xl font-black leading-snug"
              style={{ color: "var(--ink-title)" }}
            >
              {pkg.title}
            </h3>

            {/* صندوق السعر البارز */}
            <div
              className="mt-3 flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3"
              style={{
                background:
                  "linear-gradient(135deg, #fffdf8 0%, #f1e2c1 100%)",
                border: "1.5px dashed #b9965a",
                boxShadow: "0 4px 14px rgba(138, 106, 51, 0.1)",
              }}
            >
              <div className="flex flex-wrap items-baseline gap-x-2 sm:gap-x-2.5 gap-y-1 min-w-0">
                <span
                  className="font-display text-[30px] sm:text-[38px] font-black leading-none tabular-nums"
                  style={{ color: "var(--ink-price)" }}
                >
                  {displayPrice}
                  <span
                    className="mr-1 text-sm sm:text-base font-extrabold"
                    style={{ color: "var(--brand-gold-dark)" }}
                  >
                    ريال
                  </span>
                </span>
                <span
                  className="price-old text-sm sm:text-lg font-semibold tabular-nums"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {displayOldPrice} ريال
                </span>
                <span
                  className="text-[11.5px] sm:text-[13px] font-display font-extrabold whitespace-nowrap"
                  style={{ color: "var(--brand-olive-dark)" }}
                >
                  (وفّر {displaySaved} ريال فوراً)
                </span>
              </div>

              <span
                className="shrink-0 rounded-lg px-2.5 py-1 text-[11px] sm:text-xs font-display font-extrabold border whitespace-nowrap"
                style={{
                  backgroundColor: "var(--ink-save-bg)",
                  color: "var(--ink-save-text)",
                  borderColor: "var(--border-gold)",
                }}
              >
                خصم 50%
              </span>
            </div>

            {/* الوصف */}
            <p
              className="mt-3 text-[13.5px] sm:text-[14.5px] leading-relaxed"
              style={{ color: "var(--ink-body)" }}
            >
              {pkg.descriptionBefore && pkg.descriptionBold ? (
                <>
                  {pkg.descriptionBefore}
                  <strong
                    className="font-extrabold"
                    style={{ color: "var(--ink-title)" }}
                  >
                    {pkg.descriptionBold}
                  </strong>
                  {pkg.descriptionAfter}
                </>
              ) : (
                pkg.description
              )}
            </p>

            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
              {pkg.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[12.5px] sm:text-[13px] font-medium"
                  style={{ color: "var(--ink-body)" }}
                >
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                    style={{
                      backgroundColor: "var(--brand-olive-bg)",
                      borderColor: "var(--brand-olive-border)",
                      color: "var(--brand-olive)",
                    }}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* خيارات المدة والأسعار */}
            <div className="mt-4 sm:mt-5">
              <div
                className="mb-2 flex flex-wrap items-center justify-between gap-1 text-xs font-display font-bold"
                style={{ color: "var(--brand-gold-dark)" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  خيارات المدة (جميع الأسعار شاملة خصم 50%):
                </span>
                <span
                  className="text-[11px] font-medium"
                  style={{ color: "var(--ink-muted)" }}
                >
                  اضغط لاختيار المدة المناسبة لك
                </span>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                role="radiogroup"
                aria-label="خيارات مدة المساج الملكي الشامل الدافئ VIP"
              >
                {tiers.map((tier) => {
                  const isSelected = tier.id === selectedId;
                  const saved = tier.oldPrice - tier.price;

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedId(tier.id)}
                      className="relative flex sm:flex-col items-center sm:items-stretch justify-between rounded-2xl p-3 sm:p-3.5 text-right transition-all cursor-pointer"
                      style={{
                        border: isSelected
                          ? "2px solid #8c6322"
                          : tier.emphasized
                            ? "1.5px solid #c5a162"
                            : "1px solid var(--border-card)",
                        background: isSelected
                          ? "linear-gradient(180deg, #f5e6c5 0%, #ebd5a6 100%)"
                          : "rgba(255, 253, 248, 0.88)",
                        boxShadow: isSelected
                          ? "0 6px 18px rgba(140, 102, 40, 0.22)"
                          : "0 2px 8px rgba(82, 65, 34, 0.05)",
                      }}
                    >
                      <span
                        className="hidden sm:inline-flex items-center justify-center self-start mb-1.5 rounded-full px-2 py-0.5 text-[10px] font-display font-extrabold"
                        style={{
                          backgroundColor: tier.emphasized
                            ? "#74572e"
                            : isSelected
                              ? "#efe0be"
                              : "var(--bg-pill)",
                          color: tier.emphasized
                            ? "#fffaf0"
                            : isSelected
                              ? "#5c4218"
                              : "var(--ink-muted)",
                          border: tier.emphasized
                            ? "1px solid #5e441d"
                            : "1px solid var(--border-subtle)",
                        }}
                      >
                        {tier.highlightTag}
                      </span>

                      <div className="flex flex-col sm:w-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors"
                              style={{
                                borderColor: isSelected ? "#6e4d18" : "#b9965a",
                                backgroundColor: isSelected
                                  ? "#7c561b"
                                  : "transparent",
                                color: "#fffaf0",
                              }}
                            >
                              {isSelected && (
                                <Check className="h-2.5 w-2.5 stroke-[3.5]" />
                              )}
                            </span>
                            <span
                              className="font-display text-[13.5px] sm:text-sm font-extrabold"
                              style={{
                                color: isSelected
                                  ? "#47310f"
                                  : "var(--ink-title)",
                              }}
                            >
                              {tier.label}
                            </span>
                          </span>
                          <span
                            className="hidden sm:inline text-[10.5px] font-medium"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {tier.duration}
                          </span>
                        </div>

                        <div className="mt-0.5 flex items-center gap-1.5 sm:hidden">
                          <span
                            className="text-[11px]"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {tier.duration}
                          </span>
                          <span
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-display font-extrabold"
                            style={{
                              backgroundColor: tier.emphasized
                                ? "#74572e"
                                : "#efe0be",
                              color: tier.emphasized ? "#fffaf0" : "#5c4218",
                            }}
                          >
                            {tier.highlightTag}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end sm:items-start sm:mt-2">
                        <div className="flex items-baseline gap-2">
                          <span
                            className="font-display text-2xl sm:text-[25px] font-black leading-none tabular-nums"
                            style={{ color: "var(--ink-price)" }}
                          >
                            {tier.price}
                            <span
                              className="mr-1 text-xs font-bold"
                              style={{ color: "var(--brand-gold-dark)" }}
                            >
                              ريال
                            </span>
                          </span>
                          <span
                            className="price-old text-xs font-medium tabular-nums"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {tier.oldPrice} ريال
                          </span>
                        </div>
                        <span
                          className="mt-1 text-[10.5px] font-bold"
                          style={{ color: "var(--brand-olive-dark)" }}
                        >
                          وفّر {saved} ريال
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* أزرار الحجز */}
          <div
            className="mt-4 sm:mt-5 pt-3.5"
            style={{ borderTop: "1px solid rgba(185, 150, 90, 0.35)" }}
          >
            {selectedTier && (
              <p
                className="mb-2 text-center text-[11.5px] sm:text-xs font-medium"
                style={{ color: "var(--ink-title)" }}
              >
                المدة المختارة للواتساب:{" "}
                <strong className="font-display font-extrabold">
                  {selectedTier.label} ({selectedTier.duration}) —{" "}
                  {selectedTier.price} ريال
                </strong>
              </p>
            )}
            <BookingButtons
              whatsappMessage={whatsappMessage}
              contextLabel={`${pkg.title} - ${selectedTier?.label ?? ""}`}
              callLabel="اتصل للحجز الآن"
              whatsappLabel="حجز واتساب"
              size="lg"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
