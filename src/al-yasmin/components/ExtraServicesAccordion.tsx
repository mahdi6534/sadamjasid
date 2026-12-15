import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Tag } from "lucide-react";
import { EXTRA_SERVICES } from "../data/packages";
import { ShimmerBookingButtons } from "./ShimmerBookingButtons";

export const ExtraServicesAccordion: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-right transition-all cursor-pointer"
        style={{
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-gold)",
          boxShadow: "var(--card-shadow)",
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "var(--bg-pill)",
              borderColor: "var(--border-card)",
              color: "var(--brand-gold-dark)",
            }}
          >
            <Tag className="h-4 w-4" />
          </span>
          <div>
            <span
              className="block font-display text-lg sm:text-xl font-bold"
              style={{ color: "var(--ink-title)" }}
            >
              عرض باقي الخدمات والأسعار (بخصم 50%)
            </span>
            <span
              className="block text-[11px] sm:text-xs"
              style={{ color: "var(--ink-muted)" }}
            >
              الحمام بالصابون البلدي · الجاكوزي الدافئ · البديكير · الشياتسو · الرفلكسلوجي
            </span>
          </div>
        </div>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          style={{
            backgroundColor: "var(--bg-pill)",
            borderColor: "var(--border-card)",
            color: "var(--brand-gold-dark)",
          }}
        >
          <ChevronDown className="h-5 w-5" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="extra-services-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-3 rounded-2xl p-4 sm:p-5"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-card)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <div>
                {EXTRA_SERVICES.map((service, idx) => (
                  <div
                    key={service.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3.5 first:pt-1 last:pb-1"
                    style={{
                      borderBottom:
                        idx < EXTRA_SERVICES.length - 1
                          ? "1px solid var(--border-subtle)"
                          : "none",
                    }}
                  >
                    <div>
                      <h4
                        className="text-sm sm:text-base font-bold"
                        style={{ color: "var(--ink-title)" }}
                      >
                        {service.name}
                      </h4>
                      {service.note && (
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {service.note}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="flex items-baseline gap-2">
                        <span
                          className="font-display text-xl font-bold"
                          style={{ color: "var(--ink-price)" }}
                        >
                          {service.price}{" "}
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
                          {service.oldPrice} ريال
                        </span>
                      </div>
                      <span
                        className="rounded-md px-2 py-0.5 text-[10px] font-bold border"
                        style={{
                          backgroundColor: "var(--ink-save-bg)",
                          color: "var(--ink-save-text)",
                          borderColor: "var(--border-gold)",
                        }}
                      >
                        -50%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-5 pt-4"
                style={{ borderTop: "1px solid var(--border-subtle)" }}
              >
                <ShimmerBookingButtons
                  packageName="إحدى الخدمات الإضافية بخصم 50%"
                  callLabel="اتصل لحجز الخدمة"
                  whatsappLabel="حجز واتساب"
                  size="sm"
                  customWhatsappMessage="مرحباً درة المساج – فرع حي الياسمين، أرغب في حجز إحدى الخدمات الإضافية بخصم 50% (الجاكوزي / الحمام البلدي / البديكير / الشياتسو / الرفلكسلوجي)."
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
