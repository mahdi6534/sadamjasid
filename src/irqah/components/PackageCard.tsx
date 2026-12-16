import { Check, Flame, Sparkles } from "lucide-react";
import type { SpaPackage } from "../data/irqahData";
import { BookingButtons } from "./BookingButtons";

interface PackageCardProps {
  pkg: SpaPackage;
  featuredHorizontal?: boolean;
  eagerImage?: boolean;
}

export function PackageCard({
  pkg,
  featuredHorizontal = false,
  eagerImage = false,
}: PackageCardProps) {
  const isWarm = pkg.badgeTone === "warm";

  return (
    <article
      className={`spa-card group overflow-hidden rounded-3xl ${
        featuredHorizontal
          ? "grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col h-full"
      }`}
      aria-label={pkg.kicker ? `${pkg.kicker} - ${pkg.title}` : pkg.title}
    >
      {/* صورة الباقة */}
      <div
        className={`relative overflow-hidden ${
          featuredHorizontal
            ? "aspect-[16/9] lg:aspect-auto lg:col-span-5 lg:min-h-[300px]"
            : "aspect-[16/9.6] w-full"
        }`}
      >
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          loading={eagerImage ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover ${
            pkg.imagePosition ?? "object-center"
          } transition-transform duration-700 group-hover:scale-105`}
        />

        {/* تدرج كريمي ناعم عند حافة الدمج */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            featuredHorizontal ? "lg:hidden" : ""
          }`}
          style={{
            background:
              "linear-gradient(to top, rgba(255,253,248,1) 0%, rgba(255,253,248,0.28) 18%, transparent 44%)",
          }}
        />
        {featuredHorizontal && (
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, rgba(255,253,248,1) 0%, rgba(255,253,248,0.88) 4%, rgba(255,253,248,0.16) 30%, transparent 56%)",
            }}
          />
        )}

        {/* شارة الباقة */}
        <div
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 backdrop-blur-md shadow-sm"
          style={{
            backgroundColor: "rgba(255, 250, 240, 0.95)",
            border: "1px solid var(--border-gold)",
          }}
        >
          {isWarm ? (
            <Flame className="h-3.5 w-3.5 shrink-0 text-[#b45b18] fill-[#b45b18]/20" />
          ) : (
            <Sparkles
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--brand-gold-dark)" }}
            />
          )}
          <span
            className="text-[11px] sm:text-xs font-display font-bold"
            style={{ color: "var(--ink-title)" }}
          >
            {pkg.badge}
          </span>
        </div>

        {/* شارة التوفير */}
        {pkg.saved && (
          <div
            className={`absolute bottom-3 left-3 rounded-xl px-2.5 py-1 text-[11px] font-display font-bold text-white shadow-md ${
              featuredHorizontal ? "lg:bottom-3.5 lg:right-3 lg:left-auto" : ""
            }`}
            style={{
              background: "linear-gradient(135deg, #983620 0%, #b9482c 100%)",
            }}
          >
            وفّر {pkg.saved} ريال
          </div>
        )}
      </div>

      {/* تفاصيل الباقة */}
      <div
        className={`flex flex-1 flex-col ${
          featuredHorizontal
            ? "lg:col-span-7 p-4 sm:p-6 lg:p-7 justify-between"
            : "p-4 sm:p-5"
        }`}
      >
        <div>
          {pkg.kicker && (
            <p
              className="mb-1 text-xs sm:text-[13px] font-display font-extrabold"
              style={{ color: "var(--brand-gold-dark)" }}
            >
              {pkg.kicker}
            </p>
          )}
          <h3
            className={`font-display font-extrabold leading-snug text-balance ${
              featuredHorizontal
                ? "text-xl sm:text-2xl lg:text-[26px]"
                : "text-[17.5px] sm:text-[19px]"
            }`}
            style={{ color: "var(--ink-title)" }}
          >
            {pkg.title}
          </h3>

          {/* صندوق السعر */}
          {pkg.price !== undefined && pkg.oldPrice !== undefined && (
            <div
              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5"
              style={{
                background: "var(--bg-price-box)",
                border: "1px dashed var(--border-dashed)",
              }}
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span
                  className="font-display text-[30px] sm:text-[34px] font-black leading-none tabular-nums"
                  style={{ color: "var(--ink-price)" }}
                >
                  {pkg.price}
                  <span
                    className="mr-1 text-sm font-bold"
                    style={{ color: "var(--brand-gold-dark)" }}
                  >
                    ريال
                  </span>
                </span>
                <span
                  className="price-old text-sm sm:text-base font-medium tabular-nums"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {pkg.oldPrice} ريال
                </span>
                {pkg.saved && (
                  <span
                    className="text-[11.5px] font-bold"
                    style={{ color: "var(--brand-olive-dark)" }}
                  >
                    (وفّر {pkg.saved} ريال)
                  </span>
                )}
              </div>

              <span
                className="rounded-lg px-2.5 py-1 text-[11px] font-display font-bold border"
                style={{
                  backgroundColor: "var(--ink-save-bg)",
                  color: "var(--ink-save-text)",
                  borderColor: "var(--border-gold)",
                }}
              >
                خصم 50%
              </span>
            </div>
          )}

          {/* الوصف */}
          <p
            className="mt-3 text-[13.5px] sm:text-[14.5px] leading-relaxed"
            style={{ color: "var(--ink-body)" }}
          >
            {pkg.description}
          </p>

          {/* أبرز المزايا */}
          <ul
            className={`mt-3.5 mb-4 ${
              featuredHorizontal
                ? "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5"
                : "space-y-1.5"
            }`}
          >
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
        </div>

        {/* أزرار الحجز المزدوجة اللامعة */}
        <div
          className="mt-auto pt-3"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <BookingButtons
            whatsappMessage={pkg.whatsappMessage}
            contextLabel={pkg.kicker ? `${pkg.kicker} - ${pkg.title}` : pkg.title}
            callLabel="اتصل للحجز الآن"
            whatsappLabel="حجز واتساب"
            size={featuredHorizontal ? "lg" : "md"}
          />
        </div>
      </div>
    </article>
  );
}
