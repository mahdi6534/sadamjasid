import type { ReactNode, SVGProps } from "react";
import { PHONE_TEL, wa } from "./data";

type SvgProps = SVGProps<SVGSVGElement>;

function Svg({ children, className = "h-5 w-5", ...props }: SvgProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M6.5 3.5h3l1.4 3.2-1.8 1.1a12.5 12.5 0 0 0 5.1 5.1l1.1-1.8 3.2 1.4v3A2 2 0 0 1 16.5 17 13.5 13.5 0 0 1 5 5.5a2 2 0 0 1 1.5-2z" />
    </Svg>
  );
}

export function WaIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.3-1.93 1.38-.49.07-1.1.1-1.78-.11-.41-.13-.94-.3-1.62-.59-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.35.24-.26.64-.38.85-.38.21 0 .42 0 .6.01.19.01.45-.07.7.53.26.63.88 2.16.96 2.32.08.16.13.35.03.56-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.64.19.31.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.21.8-.93 1.01-1.25.21-.32.43-.26.72-.16.29.1 1.84.87 2.16 1.03.32.16.53.24.61.37.08.13.08.75-.16 1.43z"
      />
    </svg>
  );
}

export function StarIcon({ filled = true, className = "h-4 w-4" }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Stars({ value = 5, className = "" }: { value?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-[#C4A06A] ${className}`} aria-label={`${value} من 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < value} className="h-3.5 w-3.5" />
      ))}
    </span>
  );
}

export function CheckIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <Svg className={className} strokeWidth={2.4}>
      <path d="M5 12.5l4.2 4.2L19 7.5" />
    </Svg>
  );
}

export function XIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <Svg className={className} strokeWidth={2.4}>
      <path d="M7 7l10 10M17 7L7 17" />
    </Svg>
  );
}

export function ChevronIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}

export function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </Svg>
  );
}

export function DropletIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 3s6 6.2 6 10.2A6 6 0 1 1 6 13.2C6 9.2 12 3 12 3z" />
    </Svg>
  );
}

export function ClockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 1.8" />
    </Svg>
  );
}

export function UserIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" />
    </Svg>
  );
}

export function SparkIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 3l1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3z" />
      <path d="M18 14l.6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6.6-2z" />
    </Svg>
  );
}

export function ShieldIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 3.5l7 2.4v6.2c0 4.2-2.8 7.2-7 8.4-4.2-1.2-7-4.2-7-8.4V5.9l7-2.4z" />
      <path d="M9 12.1l2 2 4-4.2" />
    </Svg>
  );
}

export function SnowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 3v18M5 7.5l14 9M19 7.5l-14 9" />
      <path d="M12 3l-1.6 2.2M12 3l1.6 2.2M12 21l-1.6-2.2M12 21l1.6-2.2M5 7.5l2.4.2M5 7.5l1.2 2.2M19 16.5l-2.4-.2M19 16.5l-1.2-2.2M19 7.5l-2.4.2M19 7.5l-1.2 2.2M5 16.5l2.4-.2M5 16.5l1.2-2.2" />
    </Svg>
  );
}

export function FlameIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 3s1.5 3 1.2 5.2C15.8 7 17 8.8 17 11.4 17 14.6 14.8 17 12 17s-5-2.4-5-5.6c0-2.2 1.2-3.6 2.4-4.6C9.2 8.2 10 10 10 10s.4-3.2 2-7z" />
    </Svg>
  );
}

export function CrownIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M4 16.5l1.2-8 4.2 4.2L12 6l2.6 6.7 4.2-4.2 1.2 8H4z" />
      <path d="M5 19h14" />
    </Svg>
  );
}

export function TrophyIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M8 4h8v6a4 4 0 0 1-8 0V4z" />
      <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10M16 6h2.5A2.5 2.5 0 0 1 16 10M12 14v3M9 20h6" />
    </Svg>
  );
}

export function TargetIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5" />
    </Svg>
  );
}

export function RouteIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <circle cx="6.5" cy="6.5" r="2.2" />
      <circle cx="17.5" cy="17.5" r="2.2" />
      <path d="M8.5 7.5c3.2 0 4.2 3 4.2 5.2S14 16 17 16" />
    </Svg>
  );
}

export function StoreIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M4 9.5l1.2-4h13.6L20 9.5" />
      <path d="M5 9.5h14v9.2H5z" />
      <path d="M9 18.7v-4.2h6v4.2" />
    </Svg>
  );
}

export function AlertIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M12 4.2l8 14.2H4L12 4.2z" />
      <path d="M12 10v3.4M12 16.2h.01" />
    </Svg>
  );
}

export function DownIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M8 11.5v6.2a2 2 0 0 0 2 2h.2a2 2 0 0 0 2-1.7l.5-3.2h3.2a2 2 0 0 0 1.9-2.5l-1.1-4.2A2 2 0 0 0 15 6.5h-3.2L10.2 4" />
      <path d="M8 11.5H5.8A1.8 1.8 0 0 0 4 13.3v4.4A1.8 1.8 0 0 0 5.8 19.5H8" />
    </Svg>
  );
}

export function InfoIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 11v5M12 8h.01" />
    </Svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M14 6l-6 6 6 6" />
    </Svg>
  );
}

const ICONS = {
  droplet: DropletIcon,
  clock: ClockIcon,
  user: UserIcon,
  spark: SparkIcon,
  shield: ShieldIcon,
  snow: SnowIcon,
  trophy: TrophyIcon,
  target: TargetIcon,
  route: RouteIcon,
  store: StoreIcon,
  alert: AlertIcon,
  down: DownIcon,
};

export function NamedIcon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp className={className} />;
}

export function CallButton({
  label = "اتصل للحجز الآن",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a href={PHONE_TEL} className={`btn-gold ${className}`}>
      <PhoneIcon />
      <span>{label}</span>
    </a>
  );
}

export function WaButton({
  text,
  href,
  label = "حجز واتساب",
  className = "",
}: {
  text?: string;
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a href={href ?? wa(text ?? "")} target="_blank" rel="noopener noreferrer" className={`btn-wa ${className}`}>
      <WaIcon />
      <span>{label}</span>
    </a>
  );
}

export function ButtonPair({
  text,
  href,
  callLabel = "اتصل للحجز الآن",
  waLabel = "حجز واتساب",
}: {
  text?: string;
  href?: string;
  callLabel?: string;
  waLabel?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      <CallButton label={callLabel} />
      <WaButton text={text} href={href} label={waLabel} />
    </div>
  );
}

export function PriceBlock({
  price,
  old,
  save,
  instant = false,
  pop = false,
}: {
  price: number;
  old: number;
  save: number;
  instant?: boolean;
  pop?: boolean;
}) {
  return (
    <div className="min-w-0 text-start">
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
        <span className={`text-[2.15rem] font-bold leading-none tracking-tight text-[#2C2218] ${pop ? "price-pop" : ""}`}>
          {price}
        </span>
        <span className="text-sm text-[#5C4A3A]">ريال</span>
        <span className="text-sm text-[#C2544C] line-through decoration-[#C2544C]/80">{old} ريال</span>
      </div>
      <p className="mt-0.5 text-xs text-[#8A7764]">
        {instant ? `وفّر ${save} ريال فوراً` : `وفّر ${save} ريال`}
      </p>
    </div>
  );
}

export function DiscountPill() {
  return (
    <span className="shrink-0 rounded-full bg-[#EFE3CF] px-3 py-1 text-xs font-bold text-[#6B4E2E]">خصم 50%</span>
  );
}

export function FeatureList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid gap-2 sm:grid-cols-2" : "grid gap-2"}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[13.5px] leading-6 text-[#3F3126]">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#E7F6EE] text-[#178A46]">
            <CheckIcon />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TrustNote() {
  return (
    <p className="border-s-2 border-[#C4A06A] ps-3 text-[12.5px] leading-6 text-[#6A5644]">
      دقائقك فعلية 100% • قوة الضغط (خفيف / وسط / قوي) تتعدل على راحتك • السعر شامل بدون شروط مخفية
    </p>
  );
}

export function FocusNote({ text }: { text: string }) {
  return (
    <p className="text-[13.5px] leading-7 text-[#3F3126]">
      <span className="font-bold text-[#8A6234]">وين نركّز؟ </span>
      {text}
    </p>
  );
}

export function Ornament() {
  return (
    <div className="mx-auto flex w-36 items-center gap-3 text-[#C4A06A]" aria-hidden="true">
      <span className="h-px flex-1 bg-[#E5D9C5]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C4A06A]" />
      <span className="h-px flex-1 bg-[#E5D9C5]" />
    </div>
  );
}
