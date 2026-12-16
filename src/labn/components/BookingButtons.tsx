import { Phone } from "lucide-react";
import {
  PHONE_HREF,
  PHONE_LOCAL,
  buildWhatsAppUrl,
} from "../data/labanData";

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 14C16.31 13.87 15.09 13.27 14.87 13.19C14.64 13.11 14.48 13.07 14.31 13.31C14.15 13.56 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.33C12.74 14.21 11.94 13.94 11 13.1C10.26 12.44 9.77 11.63 9.62 11.38C9.48 11.13 9.61 11 9.73 10.88C9.84 10.77 9.98 10.59 10.1 10.45C10.22 10.3 10.27 10.2 10.35 10.03C10.43 9.87 10.39 9.72 10.33 9.6C10.27 9.48 9.77 8.26 9.57 7.77C9.37 7.29 9.16 7.36 9.01 7.35C8.86 7.34 8.7 7.34 8.53 7.34C8.37 7.34 8.1 7.4 7.87 7.65C7.65 7.9 7.01 8.5 7.01 9.72C7.01 10.94 7.9 12.11 8.02 12.28C8.14 12.44 9.77 14.95 12.25 16.02C12.84 16.27 13.3 16.43 13.66 16.54C14.25 16.73 14.79 16.7 15.22 16.64C15.7 16.57 16.68 16.04 16.89 15.46C17.09 14.88 17.09 14.39 17.03 14.29C16.97 14.18 16.81 14.12 16.56 14Z" />
    </svg>
  );
}

export function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4.01-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4.01 3.11c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  );
}

interface BookingButtonsProps {
  whatsappMessage: string;
  contextLabel: string;
  callLabel?: string;
  callPhoneSuffix?: string;
  whatsappLabel?: string;
  size?: "sm" | "md" | "lg" | "sticky";
  className?: string;
}

export function BookingButtons({
  whatsappMessage,
  contextLabel,
  callLabel = "اتصل للحجز الآن",
  callPhoneSuffix,
  whatsappLabel = "حجز واتساب",
  size = "md",
  className = "",
}: BookingButtonsProps) {
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  const sizeClasses =
    size === "sm"
      ? "min-h-[44px] text-[12.5px] sm:text-[13.5px] px-2.5 gap-1.5"
      : size === "lg"
        ? "min-h-[52px] sm:min-h-[54px] text-[14px] sm:text-[15.5px] px-3 sm:px-4 gap-2"
        : size === "sticky"
          ? "min-h-[46px] sm:min-h-[50px] text-[11.5px] sm:text-[14.5px] px-2 sm:px-3.5 gap-1.5 sm:gap-2"
          : "min-h-[48px] sm:min-h-[50px] text-[13.5px] sm:text-[14.5px] px-2.5 sm:px-3.5 gap-1.5 sm:gap-2";

  const phoneIconClass =
    size === "sm" || size === "sticky"
      ? "h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0"
      : "h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0";

  const waIconClass =
    size === "sm" || size === "sticky"
      ? "h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0"
      : "h-[18px] w-[18px] sm:h-5 sm:w-5 shrink-0";

  return (
    <div className={`grid grid-cols-2 gap-2 sm:gap-2.5 w-full ${className}`}>
      {/* الزر الأيمن: الاتصال المباشر بدون كود الدولة */}
      <a
        href={PHONE_HREF}
        className={`btn-shimmer-gold flex items-center justify-center rounded-xl font-display font-bold leading-normal text-center cursor-pointer whitespace-nowrap ${sizeClasses}`}
        aria-label={`اتصال مباشر للحجز في فرع ظهرة لبن (${contextLabel}): ${PHONE_LOCAL}`}
      >
        <Phone className={phoneIconClass} />
        <span className="inline-flex items-center gap-1 py-0.5 leading-[1.45]">
          <span>{callLabel}</span>
          {callPhoneSuffix && (
            <span dir="ltr" className="tabular-nums font-extrabold">
              {callPhoneSuffix}
            </span>
          )}
        </span>
      </a>

      {/* الزر الأيسر: حجز واتساب بكود الدولة 966 */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-shimmer-whatsapp flex items-center justify-center rounded-xl font-display font-bold leading-normal text-center cursor-pointer whitespace-nowrap ${sizeClasses}`}
        aria-label={`حجز عبر واتساب فرع ظهرة لبن - ${contextLabel}`}
      >
        <WhatsAppIcon className={waIconClass} />
        <span className="py-0.5 leading-[1.45]">{whatsappLabel}</span>
      </a>
    </div>
  );
}
