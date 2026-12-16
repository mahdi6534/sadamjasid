import { useState } from "react";
import { ChevronDown, Crown, Sparkles, Tag } from "lucide-react";
import { EXTRA_SERVICES, type ExtraService } from "../data/labanData";
import { BookingButtons } from "./BookingButtons";

function ExtraServiceItem({ service }: { service: ExtraService }) {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    service.variants?.[0] ?? ""
  );

  const saved = service.oldPrice - service.price;
  const bookingTitle =
    service.variants && selectedVariant ? selectedVariant : service.title;
  const whatsappMessage = `أرغب بحجز ${bookingTitle} (${service.price} ريال) - فرع ظهرة لبن`;

  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 transition-all ${
        service.fullWidth ? "md:col-span-2" : "flex flex-col justify-between"
      }`}
      style={{
        background: service.featured
          ? "linear-gradient(135deg, #fffaf0 0%, #f4e8ce 100%)"
          : "var(--bg-card)",
        border: service.featured
          ? "1.5px solid var(--border-gold)"
          : "1px solid var(--border-card)",
        boxShadow: "0 6px 20px rgba(82, 65, 34, 0.06)",
      }}
    >
      <div
        className={
          service.fullWidth
            ? "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
            : "flex flex-col h-full justify-between gap-3.5"
        }
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-display font-bold border"
              style={{
                backgroundColor: service.featured
                  ? "#74572e"
                  : "var(--bg-pill)",
                color: service.featured ? "#fffaf0" : "var(--brand-gold-dark)",
                borderColor: service.featured
                  ? "#74572e"
                  : "var(--border-subtle)",
              }}
            >
              {service.featured && <Crown className="h-3 w-3" />}
              {service.category}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-display font-bold"
              style={{
                backgroundColor: "var(--brand-olive-bg)",
                color: "var(--brand-olive-dark)",
              }}
            >
              <Tag className="h-2.5 w-2.5" />
              خصم 50% · وفّر {saved} ريال
            </span>
          </div>

          <h4
            className={`font-display font-extrabold leading-snug ${
              service.featured ? "text-lg sm:text-xl" : "text-base sm:text-[17px]"
            }`}
            style={{ color: "var(--ink-title)" }}
          >
            {service.title}
          </h4>

          {service.subtitle && (
            <p
              className="mt-1 text-xs sm:text-[13px] leading-relaxed"
              style={{ color: "var(--ink-body)" }}
            >
              {service.subtitle}
            </p>
          )}

          {/* اختيار نوع الحمام في بطاقة الحمامات الثلاثة */}
          {service.variants && (
            <div
              className="mt-2.5 flex flex-wrap gap-1.5"
              role="radiogroup"
              aria-label="اختر نوع الحمام"
            >
              {service.variants.map((variant) => {
                const active = variant === selectedVariant;
                return (
                  <button
                    key={variant}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedVariant(variant)}
                    className="rounded-xl px-2.5 py-1 text-[11.5px] font-display font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? "#74572e" : "var(--bg-pill)",
                      color: active ? "#fffaf0" : "var(--ink-title)",
                      border: active
                        ? "1px solid #5e441d"
                        : "1px solid var(--border-card)",
                    }}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          className={
            service.fullWidth
              ? "flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center gap-3 lg:min-w-[340px] xl:min-w-[460px]"
              : "flex flex-col gap-2.5 pt-2.5 border-t"
          }
          style={
            service.fullWidth
              ? undefined
              : { borderColor: "var(--border-subtle)" }
          }
        >
          <div
            className={`flex items-baseline gap-2 ${
              service.fullWidth ? "shrink-0 sm:min-w-[135px]" : ""
            }`}
          >
            <span
              className="font-display text-2xl sm:text-[26px] font-black leading-none tabular-nums"
              style={{ color: "var(--ink-price)" }}
            >
              {service.price}
              <span
                className="mr-1 text-xs font-bold"
                style={{ color: "var(--brand-gold-dark)" }}
              >
                ريال
              </span>
            </span>
            <span
              className="price-old text-xs sm:text-sm font-medium tabular-nums"
              style={{ color: "var(--ink-muted)" }}
            >
              {service.oldPrice} ريال
            </span>
          </div>

          <BookingButtons
            whatsappMessage={whatsappMessage}
            contextLabel={bookingTitle}
            callLabel="اتصل للحجز الآن"
            whatsappLabel="حجز واتساب"
            size="sm"
            className={service.fullWidth ? "flex-1" : ""}
          />
        </div>
      </div>
    </div>
  );
}

export function ExtraServicesAccordion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-6 sm:mt-8">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="extra-services-panel"
        className="group w-full flex items-center justify-between gap-3 rounded-2xl px-4 py-4 sm:px-6 sm:py-4.5 text-right transition-all cursor-pointer"
        style={{
          background: isOpen
            ? "linear-gradient(135deg, #f5ebd5 0%, #ede0c2 100%)"
            : "linear-gradient(135deg, #fffdf8 0%, #f5efe1 100%)",
          border: "1.5px solid var(--border-gold)",
          boxShadow: "0 8px 24px rgba(138, 106, 51, 0.12)",
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "#efe2c4",
              borderColor: "var(--border-gold)",
              color: "var(--brand-gold-dark)",
            }}
          >
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <span
              className="block font-display text-[15px] sm:text-lg font-extrabold leading-snug"
              style={{ color: "var(--ink-title)" }}
            >
              عرض باقي الخدمات والباقات (بخصم 50%)
            </span>
            <span
              className="block mt-0.5 text-[11.5px] sm:text-xs font-medium"
              style={{ color: "var(--ink-muted)" }}
            >
              التايلندي، الشياتسو، الرفلكسلوجي، الحمامات المغربية، الجاكوزي الدافئ، البديكير، وباقة العرسان VIP
            </span>
          </div>
        </div>

        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-gold)",
            color: "var(--brand-gold-dark)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
          aria-hidden="true"
        >
          <ChevronDown className="h-5 w-5" />
        </span>
      </button>

      <div
        id="extra-services-panel"
        className="accordion-grid"
        data-open={isOpen}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="accordion-inner">
          <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {EXTRA_SERVICES.map((service) => (
              <ExtraServiceItem key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
