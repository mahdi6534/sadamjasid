import React from "react";
import { motion } from "framer-motion";
import { Check, Flame, Sparkles } from "lucide-react";
import { SpaPackage } from "../data/packages";
import { ShimmerBookingButtons } from "./ShimmerBookingButtons";

interface StandardPackageCardProps {
  pkg: SpaPackage;
  index: number;
  theme: "model-a" | "model-b";
}

export const StandardPackageCard: React.FC<StandardPackageCardProps> = ({
  pkg,
  index,
  theme,
}) => {
  const isLight = theme === "model-a";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-3xl transition-all duration-300"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-card)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      {/* Image header with badge overlay */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(to top, rgba(255,253,248,0.88) 0%, rgba(255,253,248,0.12) 45%, transparent 100%)"
              : "linear-gradient(to top, rgba(50,37,27,0.90) 0%, rgba(50,37,27,0.22) 45%, transparent 100%)",
          }}
        />

        {/* Top right badge */}
        <div
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 backdrop-blur-md shadow-md"
          style={{
            backgroundColor: isLight
              ? "rgba(255, 250, 240, 0.94)"
              : "rgba(38, 28, 20, 0.90)",
            border: "1px solid var(--border-gold)",
          }}
        >
          {index === 0 ? (
            <Flame
              className="h-3.5 w-3.5"
              style={{ color: isLight ? "#b4651a" : "#f5b041" }}
            />
          ) : (
            <Sparkles
              className="h-3.5 w-3.5"
              style={{ color: "var(--brand-gold)" }}
            />
          )}
          <span
            className="text-[11px] font-bold"
            style={{ color: "var(--ink-title)" }}
          >
            {pkg.badge}
          </span>
        </div>

        {/* Discount floating badge bottom left */}
        {pkg.saved && (
          <div
            className="absolute bottom-3 left-3 rounded-xl px-2.5 py-1 text-[11px] font-bold text-white shadow-md"
            style={{
              background: isLight
                ? "linear-gradient(135deg, #9d3a23, #bc4b2f)"
                : "linear-gradient(135deg, #b5401d, #d95d32)",
            }}
          >
            وفّر {pkg.saved} ريال
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3
          className="font-display text-xl sm:text-2xl font-bold leading-snug"
          style={{ color: "var(--ink-title)" }}
        >
          {pkg.title}
        </h3>
        {pkg.subtitle && (
          <p
            className="mt-1 text-xs sm:text-[13px] font-bold"
            style={{ color: "var(--brand-gold-dark)" }}
          >
            {pkg.subtitle}
          </p>
        )}

        {/* Prominent Pricing Strip matching durtalmsaj.sa */}
        {pkg.price && pkg.oldPrice && (
          <div
            className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
            style={{
              background: "var(--bg-price-box)",
              border: "1px dashed var(--border-dashed)",
            }}
          >
            <div className="flex items-baseline gap-2.5">
              <span
                className="font-display text-3xl font-bold leading-none"
                style={{ color: "var(--ink-price)" }}
              >
                {pkg.price}
                <span
                  className="mr-1 text-sm font-medium"
                  style={{ color: "var(--brand-gold-dark)" }}
                >
                  ريال
                </span>
              </span>
              <span
                className="price-old text-sm sm:text-base"
                style={{ color: "var(--ink-muted)" }}
              >
                {pkg.oldPrice} ريال
              </span>
            </div>
            <span
              className="rounded-md px-2.5 py-1 text-[11px] font-bold border"
              style={{
                backgroundColor: "var(--ink-save-bg)",
                color: "var(--ink-save-text)",
                borderColor: "var(--border-gold)",
              }}
            >
              شامل خصم 50%
            </span>
          </div>
        )}

        <p
          className="mt-3 text-[13px] sm:text-sm leading-relaxed"
          style={{ color: "var(--ink-body)" }}
        >
          {pkg.description}
        </p>

        {/* Key highlights */}
        <ul className="mt-3.5 space-y-1.5 mb-5">
          {pkg.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2 text-xs"
              style={{ color: "var(--ink-body)" }}
            >
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--brand-olive-bg)",
                  color: "var(--brand-olive)",
                }}
              >
                <Check className="h-3 w-3" />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Pinned Dual Shimmer Buttons at Bottom */}
        <div
          className="mt-auto pt-3"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <ShimmerBookingButtons
            packageName={pkg.whatsappName}
            callLabel="اتصل للحجز الآن"
            whatsappLabel="حجز واتساب"
            size="md"
          />
        </div>
      </div>
    </motion.article>
  );
};
