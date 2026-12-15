import React from "react";
import { ShimmerBookingButtons } from "./ShimmerBookingButtons";

export const StickyBottomBar: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "var(--bg-sticky)",
        borderTop: "1px solid var(--border-gold)",
        boxShadow: "var(--sticky-shadow)",
        paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))",
      }}
      role="region"
      aria-label="شريط الحجز السريع الثابت"
    >
      <div className="mx-auto max-w-4xl px-3 pt-2">
        <div
          className="mb-1.5 flex items-center justify-between text-[11px] font-bold px-1"
          style={{ color: "var(--ink-title)" }}
        >
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1fa855]"></span>
            </span>
            فرع حي الياسمين مفتوح الآن (24 ساعة)
          </span>
          <span style={{ color: "var(--brand-gold-dark)" }}>
            خصم 50% لفترة محدودة
          </span>
        </div>

        <ShimmerBookingButtons
          packageName="حجز سريع - باقات الشتاء بخصم 50%"
          callLabel="اتصل الآن: 0536107510"
          whatsappLabel="واتساب الفرع"
          size="md"
          customWhatsappMessage="مرحباً درة المساج – فرع حي الياسمين، أرغب بالاستفسار والحجز السريع للاستفادة من عرض خصم 50% للشتاء."
        />
      </div>
    </div>
  );
};
