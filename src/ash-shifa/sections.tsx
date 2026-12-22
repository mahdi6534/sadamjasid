import { useEffect, useRef, useState } from "react";
import logo from "./assets/images/logo.png";
import {
  DURATIONS,
  FILTERS,
  GOLD_POINTS,
  GRAY_POINTS,
  HELP_WA,
  HERO_WA,
  MAP_EMBED,
  MAP_URL,
  PAINS,
  PHONE_LABEL,
  PHONE_TEL,
  PHOTO_PACKAGES,
  PROBLEM_WA,
  REVIEWS,
  SERVICES,
  VIP_IMAGE,
  WA_STICKY,
  WINTER_IMAGE,
  bookingText,
  vipText,
  type Duration,
  type FilterId,
  type Review,
  type Service,
} from "./data";
import {
  ArrowIcon,
  ButtonPair,
  CallButton,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  CrownIcon,
  DiscountPill,
  FeatureList,
  FlameIcon,
  FocusNote,
  InfoIcon,
  NamedIcon,
  Ornament,
  PhoneIcon,
  PinIcon,
  PriceBlock,
  ShieldIcon,
  SnowIcon,
  SparkIcon,
  Stars,
  TrophyIcon,
  TrustNote,
  WaButton,
  WaIcon,
  XIcon,
} from "./ui";

function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5">
      <img src={logo} alt="شعار درة المساج" className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
      <span className="min-w-0 text-right leading-none">
        <span className={`brand-title block text-[15px] sm:text-[1.35rem] ${light ? "text-white" : "text-[#3A2A16]"}`}>
          درة المساج و التدليك
        </span>
        <span className={`brand-sub mt-1 block text-[11px] sm:text-[13px] ${light ? "!text-[#E7C98A]" : ""}`}>
          الرياضي
        </span>
      </span>
    </a>
  );
}

export function TopBar() {
  return (
    <header id="top" className="sticky top-0 z-50 shadow-[0_10px_28px_rgba(44,34,24,0.12)]">
      <div className="border-b border-[#E5D9C5] bg-[#FFFCF8]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <BrandLockup />
          <a href={PHONE_TEL} className="hidden shrink-0 text-sm font-bold text-[#6B4E2E] sm:inline">
            {PHONE_LABEL}
          </a>
        </div>
      </div>
      <div className="bg-[#F6EBD8] px-3 py-1.5 text-center text-[12.5px] font-bold leading-6 text-[#6B4E2E] sm:text-sm">
        أكثر من 1,400 تقييم على خرائط قوقل • أكثر من 40,000 عميل في الشفا
      </div>
      <div className="border-b border-[#C4A06A]/30 bg-[#2A2118] text-[#F6E7C8]">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 sm:px-5">
          <p className="min-w-0 flex-1 text-[12.5px] leading-6 sm:text-sm">
            <span className="font-bold text-[#F3D7A2]">الأخصائيون رجال محترفون:</span> إندونيسيون • فلبينيون • هنود
            <span className="mx-1.5 text-[#C4A06A]">|</span>
            العمل 24 ساعة
          </p>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm shrink-0">
            <span>موقع فرع الشفا 📍</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function Hero({
  active,
  onChoose,
}: {
  active: FilterId | null;
  onChoose: (id: FilterId) => void;
}) {
  const current = FILTERS.find((f) => f.id === active);
  return (
    <section className="rise relative text-center">
      <div className="pointer-events-none absolute inset-x-0 -top-6 -z-10 h-64 bg-[radial-gradient(ellipse_at_top,rgba(196,160,106,0.22),transparent_68%)]" />
      <div className="mx-auto inline-flex max-w-full items-center gap-2 rounded-full border border-[#E5D9C5] bg-white px-3.5 py-1.5 text-[13px] text-[#6B5340] shadow-sm sm:text-sm">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4A06A]" />
        <span>درة المساج – فرع الشفا (طريق ابن تيمية) • مساج رجالي</span>
      </div>

      <h1 className="mx-auto mt-5 max-w-3xl text-[1.7rem] leading-[1.55] text-[#2C2218] sm:text-4xl md:text-[2.75rem] md:leading-[1.42]">
        خلّ البرد عند الباب...
        <span className="mt-1 block text-[#8A5A2B]">دفا جلستك يبدأ من أول لمسة.</span>
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-8 text-[#5C4636] sm:text-lg">
        غرفة دافئة تضبط حرارتها على مزاجك، زيت ندفّيه لك قبل الدخول، ودقائقك كاملة 100% بالضغط اللي يريّحك.
      </p>

      <div className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-2.5 text-right sm:gap-3">
        <div className="rounded-2xl border border-[#E5D9C5] bg-white px-3 py-3 shadow-sm">
          <p className="font-display text-[1.7rem] font-black leading-none text-[#8A5A2B] sm:text-[2rem]">+1,400</p>
          <p className="mt-1.5 text-[13px] leading-6 text-[#3F3126]">تقييم على خرائط قوقل</p>
        </div>
        <div className="rounded-2xl border border-[#E5D9C5] bg-white px-3 py-3 shadow-sm">
          <p className="font-display text-[1.7rem] font-black leading-none text-[#8A5A2B] sm:text-[2rem]">+40,000</p>
          <p className="mt-1.5 text-[13px] leading-6 text-[#3F3126]">عميل في الشفا</p>
        </div>
      </div>

      <div className="mx-auto mt-6 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
        <a href="#packages" className="btn-gold">
          <span>شوف الباقات الشتوية الآن</span>
          <ChevronIcon className="h-4 w-4" />
        </a>
        <WaButton href={HERO_WA} label="واتساب مباشر" />
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <p className="text-[15px] text-[#6B5340]">وش ودك تريّح الليلة؟</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => onChoose(f.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  on
                    ? "border-[#C4A06A] bg-gradient-to-b from-[#F8EEDD] to-[#EAD7B6] text-[#2C2218] shadow-sm"
                    : "border-[#E5D9C5] bg-white text-[#3F3126] hover:border-[#C4A06A]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        {current && (
          <p className="mx-auto mt-3 max-w-xl rounded-2xl border border-[#E5D9C5] bg-white px-4 py-2 text-sm leading-7 text-[#6B4E2E] shadow-sm">
            {current.hint}
          </p>
        )}
        <a
          href={HELP_WA}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm text-[#8A6234] underline decoration-[#C4A06A]/70 underline-offset-4"
        >
          محتار؟ قل لنا وين التعب ونساعدك تختار
        </a>
      </div>
    </section>
  );
}

function VipCard({ picked }: { picked: boolean }) {
  const [duration, setDuration] = useState<Duration>(DURATIONS[0]);
  return (
    <article
      id="pkg-royal"
      className={`anchor overflow-hidden rounded-[28px] border border-[#E0CBA8] bg-[#FFFCF8] shadow-[0_18px_50px_rgba(44,34,24,0.08)] ${picked ? "is-picked" : ""}`}
    >
      <div className="flex items-center justify-between gap-3 bg-gradient-to-l from-[#C6A15E] via-[#A67C42] to-[#8A6232] px-3 py-3 text-white sm:px-5">
        <p className="flex items-center gap-1.5 text-[13px] font-bold leading-6 sm:text-[15px]">
          <FlameIcon className="h-4 w-4 shrink-0" />
          <span>العرض الأقوى والأكثر طلباً في الشفا | خصم 50%</span>
        </p>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-[#6B4E2E] shadow-sm">
          <CrownIcon className="h-3.5 w-3.5" />
          العرض الأول
        </span>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[250px] sm:min-h-[320px] lg:min-h-full">
          <img
            src={VIP_IMAGE}
            alt="غرفة مساج فاخرة مدفأة في فرع الشفا"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#FFFCF8] to-transparent lg:block" />
          <span className="badge-float absolute top-3 right-3">
            <SparkIcon className="h-3.5 w-3.5 text-[#A67C42]" />
            خصم 50% حقيقي
          </span>
          <span key={duration.save} className="badge-save price-pop absolute right-3 bottom-3">
            وفّر {duration.save} ريال فوراً
          </span>
        </div>

        <div className="space-y-3.5 p-4 sm:p-6">
          <h3 className="text-[1.45rem] leading-snug text-[#2C2218] sm:text-[1.7rem]">المساج الملكي الشامل الدافئ VIP</h3>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#C4A06A] bg-[#FFFCF8] px-3 py-3">
            <PriceBlock price={duration.price} old={duration.old} save={duration.save} instant pop />
            <DiscountPill />
          </div>

          <TrustNote />

          <FeatureList
            columns
            items={[
              "غرفة خاصة مدفأة 100% ومجهزة قبل وصولك",
              "زيوت مساج دافئة لراحة عميقة وفك الشد",
              "أخصائيون رجال: الفلبين، إندونيسيا، والهند",
              "متاح 24 ساعة بتعقيم صارم وأدوات استخدام واحد",
            ]}
          />

          <FocusNote text="كامل الجسم (الظهر، الأكتاف، الرقبة، الأرجل والأقدام) مع إمكانية تعديل قوة الضغط (خفيف / وسط / قوي) أثناء الجلسة." />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="flex items-center gap-1.5 text-[13px] font-bold text-[#3F3126]">
              <ClockIcon className="h-4 w-4 text-[#A67C42]" />
              خيارات المدة (جميع الأسعار شاملة خصم 50%):
            </p>
            <p className="flex items-center gap-1 text-[12px] text-[#8A7764]">
              <InfoIcon className="h-3.5 w-3.5" />
              اضغط لاختيار المدة المناسبة لك
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5" role="radiogroup" aria-label="مدة الجلسة">
            {DURATIONS.map((d) => {
              const on = duration.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setDuration(d)}
                  className={`dur ${on ? "on" : ""}`}
                >
                  <span className="tag">{d.tag}</span>
                  <span className="mt-1.5 block text-[13px] font-bold leading-tight text-[#2C2218] sm:text-sm">{d.name}</span>
                  <span className="block text-[10px] text-[#8A7764]">{d.minutes} دقيقة</span>
                  <span className="mt-1 block text-[1.25rem] font-bold leading-none text-[#2C2218] sm:text-[1.45rem]">{d.price}</span>
                  <span className="block text-[10px] text-[#C2544C] line-through">{d.old} ريال</span>
                  <span className="block text-[10px] text-[#6B5340]">وفّر {d.save}</span>
                  {on && (
                    <span className="dur-check absolute top-1.5 left-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#178A46] text-white">
                      <CheckIcon className="h-2.5 w-2.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="rounded-xl bg-[#FBF7F1] px-3 py-2 text-center text-[13px] leading-6 text-[#6B4E2E]">
            المدة المختارة للواتساب: {duration.name} ({duration.minutes} دقيقة) — {duration.price} ريال
          </p>

          <ButtonPair text={vipText(duration)} />
        </div>
      </div>
    </article>
  );
}

function PhotoCard({
  id,
  picked,
}: {
  id: string;
  picked: boolean;
}) {
  const pkg = PHOTO_PACKAGES.find((p) => p.id === id)!;
  return (
    <article id={pkg.id} className={`lux anchor flex h-full flex-col overflow-hidden ${picked ? "is-picked" : ""}`}>
      <div className="relative h-52 sm:h-60">
        <img src={pkg.image} alt={pkg.alt} loading="lazy" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
        <span className="badge-float absolute top-3 right-3">
          <FlameIcon className="h-3.5 w-3.5 text-[#A67C42]" />
          {pkg.badge}
        </span>
        <span className="badge-save absolute bottom-3 left-3">وفّر {pkg.save} ريال</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        {pkg.kicker && <p className="text-sm text-[#8A7764]">{pkg.kicker}</p>}
        <h3 className="text-xl leading-snug text-[#2C2218]">{pkg.title}</h3>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFE4D4] bg-[#FBF7F1] px-3 py-2.5">
          <PriceBlock price={pkg.price} old={pkg.old} save={pkg.save} />
          <DiscountPill />
        </div>
        <TrustNote />
        <FocusNote text={pkg.focus} />
        <FeatureList items={pkg.features} />
        <div className="mt-auto pt-1">
          <ButtonPair text={bookingText(pkg.title, pkg.price)} />
        </div>
      </div>
    </article>
  );
}

export function Packages({ picked }: { picked: string | null }) {
  return (
    <section id="packages" className="anchor mt-8 space-y-4">
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-lg text-[#2C2218] sm:text-xl">الباقات الشتوية</h2>
        <span className="chip !py-1 text-xs">خصم 50% على الكل</span>
      </div>
      <VipCard picked={picked === "pkg-royal"} />
      <div className="grid gap-4 md:grid-cols-2">
        {PHOTO_PACKAGES.map((pkg) => (
          <PhotoCard key={pkg.id} id={pkg.id} picked={picked === pkg.id} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service, wide, picked }: { service: Service; wide?: boolean; picked: boolean }) {
  const [variant, setVariant] = useState(service.variants?.[0] ?? "");
  const name = variant || service.title;
  const message = bookingText(name, service.price);
  const darkTag = service.tag === "باقة متكاملة";

  const head = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
            darkTag ? "bg-[#8A6232] text-white" : "bg-[#F3E7D4] text-[#6B4E2E]"
          }`}
        >
          {service.tag}
        </span>
        <span className="rounded-full bg-[#F4F7F2] px-2.5 py-1 text-xs text-[#3E6B4A]">
          خصم 50% • وفّر {service.save} ريال
        </span>
      </div>
      <h3 className="text-lg leading-snug text-[#2C2218] sm:text-xl">{service.title}</h3>
      <p className="text-sm leading-7 text-[#5C4A3A]">{service.desc}</p>
      {service.variants && (
        <div className="flex flex-wrap gap-2 pt-1">
          {service.variants.map((v) => {
            const on = variant === v;
            return (
              <button
                key={v}
                type="button"
                aria-pressed={on}
                onClick={() => setVariant(v)}
                className={`rounded-full px-3 py-1.5 text-xs transition ${
                  on ? "bg-[#6B4E2E] text-white" : "bg-[#F6F1E8] text-[#5C4A3A] hover:bg-[#EFE4D2]"
                }`}
              >
                {v}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  if (wide) {
    return (
      <article id={service.id} className={`lux anchor p-4 sm:p-5 ${picked ? "is-picked" : ""}`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl flex-1">{head}</div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <PriceBlock price={service.price} old={service.old} save={service.save} />
            <div className="grid w-full grid-cols-2 gap-2 sm:w-[340px]">
              <CallButton />
              <WaButton text={message} />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article id={service.id} className={`lux anchor flex h-full flex-col p-4 sm:p-5 ${picked ? "is-picked" : ""}`}>
      {head}
      <div className="my-3 h-px bg-[#EFE4D4]" />
      <div className="mt-auto space-y-3">
        <div className="flex justify-end">
          <PriceBlock price={service.price} old={service.old} save={service.save} />
        </div>
        <ButtonPair text={message} />
      </div>
    </article>
  );
}

export function Services({
  open,
  onToggle,
  picked,
}: {
  open: boolean;
  onToggle: () => void;
  picked: string | null;
}) {
  const top = SERVICES[0];
  const mid = SERVICES.slice(1, 7);
  const bottom = SERVICES[7];
  return (
    <section className="mt-8" id="services">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#E5D9C5] bg-[#F7F1E6] px-3 py-3.5 text-start shadow-sm sm:px-4"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#8A6234] shadow-sm">
            <SparkIcon />
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-bold leading-6 text-[#2C2218] sm:text-base">
              عرض باقي الخدمات والباقات (بخصم 50%)
            </span>
            <span className="mt-0.5 block text-[12.5px] leading-6 text-[#7A6552]">
              التايلندي، الشياتسو، الرفلكسلوجي، الحمامات المغربية، الجاكوزي الدافئ، البديكير، وباقة العرسان VIP.
            </span>
          </span>
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#6B4E2E] shadow-sm">
          <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <div className={`acc ${open ? "open" : ""}`}>
        <div>
          <div className="space-y-4 px-0.5 pt-4 pb-1">
            <ServiceCard service={top} wide picked={picked === top.id} />
            <div className="grid gap-4 md:grid-cols-2">
              {mid.map((service) => (
                <ServiceCard key={service.id} service={service} picked={picked === service.id} />
              ))}
            </div>
            <ServiceCard service={bottom} wide picked={picked === bottom.id} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section className="mt-12 md:mt-16">
      <Ornament />
      <article className="mt-4 rounded-[28px] border border-[#E5D9C5] bg-[#FBF7F1] p-4 shadow-[0_16px_40px_rgba(44,34,24,0.05)] sm:p-6">
        <p className="mb-5 flex items-center justify-center gap-2 text-center text-sm font-bold text-[#6B4E2E]">
          <SnowIcon className="h-4 w-4" />
          الوعي بالمشكلة والحل الشتوي · لسكان الشفا
        </p>
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="relative hidden min-h-[560px] overflow-hidden rounded-[24px] lg:block">
            <img
              src={WINTER_IMAGE}
              alt="رجل يستريح بعد زحمة الطريق في ليلة ممطرة"
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F6EFE4] text-[#8A6234]">
                  <SparkIcon />
                </span>
                <div>
                  <p className="font-bold text-[#2C2218]">راحتك الصح في مكانك 24 ساعة</p>
                  <p className="mt-1 text-sm leading-6 text-[#6B5340]">
                    جلسة واحدة بيد أخصائي محترف تفرق معك في راحتك ونشاطك طوال الأسبوع.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-[1.45rem] leading-[1.55] text-[#2C2218] sm:text-[1.85rem]">
              زحمة طريق ديراب وابن تيمية + برد الشتاء + إرهاق الدوام..
              <span className="mt-1 block">لا تترك التعب يتراكم في جسمك!</span>
            </h2>
            <p className="text-[15px] leading-8 text-[#4A3B2E]">
              بين مشوار الدوام اليومي وزحمة الطريق، وبرد ليالي الشتاء، جسمك يجمع شداً وتعباً في الظهر والرقبة ما يروح بالنوم العادي. والأسوأ إنك تضيع وقتك وفلوسك في محل عادي ما يعطيك إلا "مسح زيت" في غرفة باردة أو وقت ناقص!
            </p>
            <div className="overflow-hidden rounded-3xl lg:hidden">
              <img src={WINTER_IMAGE} alt="راحة بعد يوم طويل في ليلة شتوية" className="h-72 w-full object-cover object-[center_18%]" />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {PAINS.map((pain) => (
                <div key={pain.title} className="rounded-2xl border border-[#EFE4D4] bg-white p-3.5 shadow-sm">
                  <span className="mb-2 grid h-9 w-9 place-items-center rounded-xl bg-[#F6EFE4] text-[#8A6234]">
                    <NamedIcon name={pain.icon} />
                  </span>
                  <h3 className="mb-1 text-sm leading-6">{pain.title}</h3>
                  <p className="text-[12.5px] leading-6 text-[#6B5340]">{pain.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#C9E6D4] bg-[#EAF6EF] p-4">
              <div className="mb-2 flex items-start gap-2">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#178A46]">
                  <ShieldIcon />
                </span>
                <h3 className="text-[15px] leading-7 text-[#1E4D32]">
                  خذ المساج الصح عندك في الشفا – درة المساج (مفتوح 24 ساعة)
                </h3>
              </div>
              <p className="text-sm leading-7 text-[#2C5A40]">
                في فرعنا على طريق ابن تيمية: غرف مدفأة 100% تضبط حرارتها على مزاجك، زيوت دافئة، دقائق فعلية كاملة تبدأ من أول لمسة، وبخار مغربي حار يطرد البرد على يد أخصائيين رجال احترافيين من الفلبين وإندونيسيا والهند بخصم 50%.
              </p>
            </div>
            <a href="#pkg-royal" className="inline-flex items-center gap-1 text-sm font-bold text-[#8A6234]">
              <span>لا تطلع برا لين.. احجز المساج الملكي الدافئ بـ 140 ريال الآن</span>
              <ArrowIcon />
            </a>
            <ButtonPair href={PROBLEM_WA} callLabel="اتصل للحجز الفوري" waLabel="احجز عبر واتساب" />
          </div>
        </div>
      </article>
    </section>
  );
}

function CompareRow({
  icon,
  text,
  good,
}: {
  icon: Parameters<typeof NamedIcon>[0]["name"];
  text: string;
  good: boolean;
}) {
  return (
    <div className={`flex items-center gap-2.5 rounded-2xl border px-3 py-3 ${good ? "border-[#EFE4D4] bg-white" : "border-[#E6E1DA] bg-[#F7F5F2]"}`}>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${good ? "bg-[#F6EFE4] text-[#8A6234]" : "bg-white text-[#8A7B70]"}`}>
        <NamedIcon name={icon} />
      </span>
      <p className={`flex-1 text-[13.5px] leading-6 ${good ? "text-[#3F3126]" : "text-[#6D6258]"}`}>{text}</p>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${good ? "bg-[#E7F6EE] text-[#178A46]" : "bg-[#F8E8E6] text-[#A3544C]"}`}>
        {good ? <CheckIcon /> : <XIcon />}
      </span>
    </div>
  );
}

export function Compare() {
  return (
    <section className="mt-12 md:mt-16">
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D9C5] bg-white px-3.5 py-1.5 text-sm text-[#6B4E2E] shadow-sm">
          <TrophyIcon className="h-4 w-4" />
          ليش درة المساج غير عن أي محل ثاني في الشفا؟
        </div>
        <h2 className="mt-4 text-[1.5rem] leading-[1.55] text-[#2C2218] sm:text-3xl">
          فلوسك وحدة.. بس الفرق شاسع!
          <span className="mt-1 block text-[1.2rem] sm:text-2xl">
            ليش أكثر من 1,400 تقييم على خرائط قوقل وأكثر من 40,000 عميل في الشفا يختارون درة المساج؟
          </span>
        </h2>
      </div>

      <div className="relative mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
        <article className="overflow-hidden rounded-[24px] border border-[#E0CBA8] bg-white shadow-[0_16px_40px_rgba(166,124,66,0.1)]">
          <div className="flex items-center justify-between gap-2 bg-gradient-to-l from-[#C6A15E] to-[#8C642F] px-4 py-3.5 text-white">
            <p className="font-bold">درة المساج – فرع الشفا</p>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs">الاختيار الأضمن</span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/25">
                <CheckIcon />
              </span>
            </div>
          </div>
          <div className="space-y-2.5 p-3 sm:p-4">
            {GOLD_POINTS.map((row) => (
              <CompareRow key={row.text} icon={row.icon} text={row.text} good />
            ))}
          </div>
          <div className="bg-[#F6EBD8] px-4 py-3 text-center text-sm font-bold text-[#6B4E2E]">
            المساج الملكي الدافئ بـ 140 ريال فقط • مفتوح 24 ساعة
          </div>
        </article>

        <div className="z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5D9C5] bg-[#FAF6F0] text-sm font-bold text-[#6B4E2E] shadow-md lg:absolute lg:top-1/2 lg:left-1/2 lg:h-16 lg:w-16 lg:-translate-x-1/2 lg:-translate-y-1/2">
          مقابل
        </div>

        <article className="overflow-hidden rounded-[24px] border border-[#E4DFD8] bg-[#F4F1EC]">
          <div className="flex items-center justify-between gap-2 bg-[#E6E1DA] px-4 py-3.5 text-[#6B625A]">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#A3544C]">
                <XIcon />
              </span>
              <p className="font-bold">المحلات العادية</p>
            </div>
            <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs">تجربة غير مضمونة</span>
          </div>
          <div className="space-y-2.5 p-3 sm:p-4">
            {GRAY_POINTS.map((row) => (
              <CompareRow key={row.text} icon={row.icon} text={row.text} good={false} />
            ))}
          </div>
          <div className="bg-[#E7E2DB] px-4 py-3 text-center text-sm text-[#6D6258]">
            نفس السعر تقريباً.. بدون الدفء ولا الاحترافية
          </div>
        </article>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article dir="rtl" className="w-[300px] shrink-0 rounded-2xl border border-[#E5D9C5] bg-white p-4 shadow-sm sm:w-[340px]">
      <Stars value={review.stars} />
      <p className="mt-3 text-[14.5px] leading-7 text-[#3F3126]">"{review.text}"</p>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0E6D8] pt-3">
        <div>
          <p className="text-sm font-bold text-[#2C2218]">{review.name}</p>
          <p className="text-xs text-[#8A7764]">{review.area}</p>
        </div>
        <span className="rounded-full bg-[#F6EFE4] px-2.5 py-1 text-[11px] text-[#6B4E2E]">{review.source}</span>
      </div>
    </article>
  );
}

export function Reviews() {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const tick = () => {
      const el = scroller.current;
      if (el && !paused.current) {
        el.scrollLeft += 0.55;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const loop = [...REVIEWS, ...REVIEWS];
  return (
    <section className="mt-12 md:mt-16">
      <div className="text-center">
        <Ornament />
        <h2 className="mt-3 text-2xl leading-snug text-[#2C2218] sm:text-3xl">
          آراء عملاء فرع الشفا — أكثر من 1,400 تقييم على خرائط قوقل
        </h2>
        <p className="mt-2 text-sm text-[#8A7764]">اسحب البطاقات أو خلّها تتحرك — دفء، وقت كامل، وضغط على مزاجك</p>
      </div>
      <div className="marquee-fade mt-5">
        <div
          ref={scroller}
          dir="ltr"
          className="no-scrollbar flex cursor-grab gap-3 overflow-x-auto pb-2 active:cursor-grabbing"
          onMouseEnter={() => {
            paused.current = true;
          }}
          onMouseLeave={() => {
            paused.current = false;
          }}
          onPointerDown={() => {
            paused.current = true;
          }}
          onPointerUp={() => {
            paused.current = false;
          }}
          onPointerCancel={() => {
            paused.current = false;
          }}
        >
          {loop.map((review, i) => (
            <ReviewCard key={`${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section className="mt-12 md:mt-16">
      <div className="text-center">
        <h2 className="text-2xl leading-snug text-[#2C2218] sm:text-[1.7rem]">
          موقعنا: حي الشفا – طريق ابن تيمية (مفتوح 24 ساعة)
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#6B5340]">
          درة المساج و التدليك الرياضي — مساج رجالي، أخصائيون رجال، والغرف تبقى دافية طول الليل.
        </p>
        <p className="mx-auto mt-2 max-w-xl rounded-2xl bg-white px-4 py-2 text-sm font-bold leading-7 text-[#6B4E2E] shadow-sm">
          أكثر من 1,400 تقييم على خرائط قوقل • أكثر من 40,000 عميل في الشفا
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="chip">مفتوح 24 ساعة</span>
          <span className="chip">مساج رجالي</span>
          <a className="chip" href={PHONE_TEL}>
            <PhoneIcon className="h-3.5 w-3.5" />
            {PHONE_LABEL}
          </a>
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-[24px] border border-[#E5D9C5] bg-white p-1.5 shadow-sm sm:p-2">
        <iframe
          title="خريطة فرع الشفا على طريق ابن تيمية"
          src={MAP_EMBED}
          className="h-[320px] w-full rounded-[18px] md:h-[430px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold mx-auto mt-4 w-full max-w-md">
        <PinIcon />
        افتح الاتجاهات في خرائط قوقل
      </a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 bg-[#2A2118] px-4 pt-10 pb-28 text-[#F3E6D4]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <BrandLockup light />
        <p className="text-sm leading-7 text-[#E7D3B4]">فرع الشفا — طريق ابن تيمية، الرياض</p>
        <p className="text-sm font-bold text-[#F3D7A2]">أكثر من 1,400 تقييم على خرائط قوقل • أكثر من 40,000 عميل في الشفا</p>
        <p className="text-sm text-[#CDB89A]">مساج رجالي • أخصائيون رجال • مفتوح 24 ساعة • خصم 50%</p>
        <a href={PHONE_TEL} className="mt-1 text-base font-bold text-[#F3D7A2]">
          {PHONE_LABEL}
        </a>
      </div>
    </footer>
  );
}

export function BottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E5D9C5] bg-[#FAF6F0]/95 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(44,34,24,0.08)] backdrop-blur-md">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2.5">
        <CallButton label="اتصال مباشر" />
        <a href={WA_STICKY} target="_blank" rel="noopener noreferrer" className="btn-wa">
          <WaIcon />
          <span>حجز واتساب</span>
        </a>
      </div>
    </div>
  );
}
