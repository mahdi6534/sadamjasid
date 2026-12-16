import { PHONE_LOCAL } from "../data/labanData";
import { BookingButtons } from "./BookingButtons";

export function StickyBottomBar() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-sticky)",
        borderTop: "1px solid var(--border-gold)",
        boxShadow: "var(--sticky-shadow)",
        paddingBottom: "max(0.6rem, env(safe-area-inset-bottom))",
      }}
      role="region"
      aria-label="شريط الحجز السريع الثابت - فرع ظهرة لبن"
    >
      <div className="mx-auto max-w-4xl px-2.5 sm:px-4 pt-1.5 sm:pt-2">
        <div
          className="mb-1.5 flex items-center justify-between gap-2 px-1 text-[10.5px] sm:text-[11.5px] font-display font-bold"
          style={{ color: "var(--ink-title)" }}
        >
          <span className="inline-flex items-center gap-1.5 min-w-0 leading-[1.45]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16a34a]" />
            </span>
            <span className="whitespace-nowrap">
              فرع ظهرة لبن مفتوح الآن (24 ساعة)
            </span>
          </span>
          <span
            className="shrink-0"
            style={{ color: "var(--brand-gold-dark)" }}
          >
            خصم 50% شتوي
          </span>
        </div>

        <BookingButtons
          whatsappMessage="أرغب بالحجز والاستفسار عن عروض الشتاء (خصم 50%) - فرع ظهرة لبن"
          contextLabel="حجز سريع - فرع ظهرة لبن"
          callLabel="اتصل الآن:"
          callPhoneSuffix={PHONE_LOCAL}
          whatsappLabel="واتساب فرع لبن"
          size="sticky"
        />
      </div>
    </div>
  );
}
