import React from "react";
import { Phone } from "lucide-react";

interface ShimmerBookingButtonsProps {
  packageName: string;
  callLabel?: string;
  whatsappLabel?: string;
  customWhatsappMessage?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const PHONE_LOCAL = "0536107510";
const WHATSAPP_INTL = "966536107510";

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 14C16.31 13.87 15.09 13.27 14.87 13.19C14.64 13.11 14.48 13.07 14.31 13.31C14.15 13.56 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.33C12.74 14.21 11.94 13.94 11 13.1C10.26 12.44 9.77 11.63 9.62 11.38C9.48 11.13 9.61 11 9.73 10.88C9.84 10.77 9.98 10.59 10.1 10.45C10.22 10.3 10.27 10.2 10.35 10.03C10.43 9.87 10.39 9.72 10.33 9.6C10.27 9.48 9.77 8.26 9.57 7.77C9.37 7.29 9.16 7.36 9.01 7.35C8.86 7.34 8.7 7.34 8.53 7.34C8.37 7.34 8.1 7.4 7.87 7.65C7.65 7.9 7.01 8.5 7.01 9.72C7.01 10.94 7.9 12.11 8.02 12.28C8.14 12.44 9.77 14.95 12.25 16.02C12.84 16.27 13.3 16.43 13.66 16.54C14.25 16.73 14.79 16.7 15.22 16.64C15.7 16.57 16.68 16.04 16.89 15.46C17.09 14.88 17.09 14.39 17.03 14.29C16.97 14.18 16.81 14.12 16.56 14Z" />
  </svg>
);

export const ShimmerBookingButtons: React.FC<ShimmerBookingButtonsProps> = ({
  packageName,
  callLabel = "اتصل للحجز الآن",
  whatsappLabel = "حجز واتساب",
  customWhatsappMessage,
  size = "md",
  className = "",
}) => {
  const defaultMsg = `مرحباً درة المساج – فرع حي الياسمين، أرغب في حجز: ${packageName} (بخصم 50% لفترة محدودة).`;
  const encodedText = encodeURIComponent(customWhatsappMessage || defaultMsg);
  const whatsappUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodedText}`;

  const heightClass =
    size === "sm"
      ? "min-h-[46px] text-[13px] sm:text-sm px-2.5"
      : size === "lg"
      ? "min-h-[54px] text-[15px] sm:text-base px-4"
      : "min-h-[50px] text-[14px] sm:text-[15px] px-3";

  return (
    <div className={`grid grid-cols-2 gap-2.5 w-full ${className}`}>
      {/* Right button (RTL first child): Call WITHOUT country code */}
      <a
        href={`tel:${PHONE_LOCAL}`}
        className={`btn-shimmer-gold flex items-center justify-center gap-2 rounded-xl font-bold leading-tight text-center cursor-pointer ${heightClass}`}
        aria-label={`اتصال مباشر للحجز في فرع الياسمين: ${PHONE_LOCAL}`}
      >
        <Phone className={size === "sm" ? "h-4 w-4 shrink-0" : "h-[18px] w-[18px] shrink-0"} />
        <span className="truncate">{callLabel}</span>
      </a>

      {/* Left button (RTL second child): WhatsApp WITH 966 country code */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-shimmer-whatsapp flex items-center justify-center gap-2 rounded-xl font-bold leading-tight text-center cursor-pointer ${heightClass}`}
        aria-label={`حجز عبر واتساب فرع الياسمين - ${packageName}`}
      >
        <WhatsAppIcon className={size === "sm" ? "h-[17px] w-[17px] shrink-0" : "h-5 w-5 shrink-0"} />
        <span className="truncate">{whatsappLabel}</span>
      </a>
    </div>
  );
};
