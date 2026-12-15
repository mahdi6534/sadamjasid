import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  theme?: "model-a" | "model-b";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  theme = "model-a",
}) => {
  const isLight = theme === "model-a";

  return (
    <div
      className="flex items-center gap-2.5 select-none"
      aria-label="درة المساج والتدليك - فرع الياسمين"
    >
      <div
        className={`relative flex items-center justify-center rounded-xl border transition-colors ${
          isLight
            ? "border-[#c9af7e] bg-gradient-to-br from-[#fffaf0] via-[#f5ecd7] to-[#ebdec0] shadow-[0_3px_12px_rgba(138,106,51,0.16)]"
            : "border-[#d9a452]/55 bg-gradient-to-br from-[#473321] via-[#312217] to-[#241910] shadow-[0_0_16px_rgba(217,138,43,0.22)]"
        } ${compact ? "h-9 w-9" : "h-11 w-11 sm:h-12 sm:w-12"}`}
      >
        <img
          src="/al-yasmin/images/logo.png"
          alt=""
          aria-hidden="true"
          className={compact ? "h-12 w-12 object-contain" : "h-14 w-14 object-contain"}
        />
      </div>

      {/* Arabic Brand Name */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-wide transition-colors ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
          style={{ color: isLight ? "#5b4523" : "#faebd0" }}
        >
          درة المساج والتدليك
        </span>
        {compact && (
          <span
            className="mt-0.5 text-[10px] sm:text-[11px] font-medium"
            style={{ color: "var(--brand-gold)" }}
          >
            فرع حي الياسمين · طريق أنس بن مالك
          </span>
        )}
      </div>
    </div>
  );
};
