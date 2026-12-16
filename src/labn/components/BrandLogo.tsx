interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div
      className="flex items-center gap-2 sm:gap-2.5 select-none min-w-0"
      aria-label="درة المساج والتدليك الرياضي - فرع ظهرة لبن"
    >
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-xl border border-[#c9af7e] bg-gradient-to-br from-[#fffaf0] via-[#f5ecd7] to-[#ebdec0] shadow-[0_3px_12px_rgba(138,106,51,0.16)] ${
          compact
            ? "h-9 w-9"
            : "h-9 w-9 min-[390px]:h-10 min-[390px]:w-10 sm:h-11 sm:w-11"
        }`}
      >
        <img
          src="/dhahrat-laban/images/logo.png"
          alt=""
          aria-hidden="true"
          width={44}
          height={44}
          className={
            compact
              ? "h-8 w-8 object-contain"
              : "h-8 w-8 min-[390px]:h-9 min-[390px]:w-9 sm:h-10 sm:w-10 object-contain"
          }
        />
      </div>
      <div className="flex flex-col leading-snug min-w-0 text-right">
        <span
          className={`font-display font-extrabold whitespace-nowrap ${
            compact
              ? "text-sm sm:text-base"
              : "text-[13.5px] min-[390px]:text-[15px] sm:text-lg"
          }`}
          style={{ color: "var(--ink-title)" }}
        >
          درة المساج والتدليك
        </span>
        <span
          className="text-[10px] min-[390px]:text-[10.5px] sm:text-[11px] font-bold whitespace-nowrap"
          style={{ color: "var(--brand-gold-dark)" }}
        >
          فرع ظهرة لبن · مفتوح 24 ساعة
        </span>
      </div>
    </div>
  );
}
