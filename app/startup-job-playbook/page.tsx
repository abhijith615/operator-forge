import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";

import { LogoMark } from "@/components/brand/logo";
import { Marquee } from "@/components/motion/marquee";
import { MetaPixelEvent } from "@/components/offer/meta-pixel";
import {
  BrochureLink,
  BundleGate,
  BundleLink,
  Counter,
  CurriculumLink,
  DiscountPopup,
  EnrollLink,
  JobDoctor,
  OfferBanner,
  OfferStrip,
  PinCard,
  Rise as Reveal,
  StackSection,
  StickyBar,
  WatchIntro,
} from "@/components/playbook/client";
import { inr, whatsappUrl } from "@/lib/constants/offer";
import { PLAYBOOK, PLAYBOOK_ROUTE } from "@/lib/constants/playbook";
import { playbookSerif } from "@/lib/fonts-playbook";
import { cn } from "@/lib/utils";

import "./playbook.css";

const P = PLAYBOOK;
const PRICE = inr(P.price);

export const metadata: Metadata = {
  title: { absolute: P.meta.title },
  description: P.meta.description,
  alternates: { canonical: PLAYBOOK_ROUTE },
  openGraph: { title: P.meta.title, description: P.meta.description, url: PLAYBOOK_ROUTE, type: "website", siteName: "Operator Forge" },
  twitter: { card: "summary_large_image", title: P.meta.title, description: P.meta.description },
};

export const viewport: Viewport = { themeColor: "#0B0B09", colorScheme: "dark" };

function jsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: P.name,
      description: P.meta.description,
      inLanguage: "ml",
      provider: { "@type": "Organization", name: "Operator Forge", sameAs: "https://www.operatorforge.in" },
      offers: { "@type": "Offer", price: P.price, priceCurrency: P.currency, category: "Paid" },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT5H" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: P.faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
  ];
}

/* ─── Shared pieces ─────────────────────────────────────────────────────── */

const WRAP = "mx-auto w-full max-w-6xl px-4 sm:px-6";
/** Every section after the hero: rounded top, tucked under the one before, shadow cast upwards. */
const CARD = "-mt-12 rounded-t-[32px] shadow-[0_-28px_60px_-24px_rgba(0,0,0,0.55)] md:rounded-t-[52px]";
const PAD = "pt-16 pb-24 md:pt-24 md:pb-32";
const H2 = "text-[clamp(2.35rem,9.6vw,4.6rem)] leading-[0.98] font-black tracking-[-0.045em]";
const EYEBROW = "font-mono text-[12px] font-semibold tracking-[0.2em] uppercase";

function Em({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("pb-serif font-normal tracking-[-0.02em] italic", className)}>{children}</span>;
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={cn("size-3.5", className)} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5", className)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

/** The main call to action. `tone` is the colour of the section it sits on. */
function CTA({ label, location, tone = "dark", className }: { label: string; location: string; tone?: "dark" | "light" | "yellow"; className?: string }) {
  return (
    <EnrollLink
      location={location}
      useOffer
      className={cn(
        "group inline-flex h-[60px] items-center justify-center gap-3 rounded-2xl border-2 px-7 text-[17px] font-extrabold tracking-[-0.01em] transition-[transform,box-shadow] duration-150 active:translate-y-[3px] md:h-16 md:text-[18px]",
        tone === "dark" && "border-[#FFC21A] bg-[#FFC21A] text-[#0B0B09] shadow-[0_5px_0_#8a6a00] active:shadow-[0_2px_0_#8a6a00]",
        tone === "light" && "border-[#0B0B09] bg-[#FFC21A] text-[#0B0B09] shadow-[0_5px_0_#0B0B09] active:shadow-[0_2px_0_#0B0B09]",
        tone === "yellow" && "border-[#0B0B09] bg-[#0B0B09] text-white shadow-[0_5px_0_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      {label} — {PRICE}
      <Arrow className="transition-transform group-hover:translate-x-1" />
    </EnrollLink>
  );
}

/** The tilted double band: one yellow rail, one black, running opposite ways. */
function Bands() {
  const words = P.ticker.map((word) => (
    <span key={word} className="flex items-center gap-5 px-5">
      {word}
      <span aria-hidden className="text-[0.7em]">✦</span>
    </span>
  ));
  return (
    <div aria-hidden className="relative h-[124px] md:h-[150px]">
      <div className="absolute inset-x-[-10%] top-[30px] -rotate-[4deg] bg-[#0B0B09] py-3 text-[20px] font-black tracking-[-0.02em] text-[#F2EADB] uppercase md:text-[26px]">
        <Marquee speed={36} className="[mask-image:none] [&>div]:[animation-direction:reverse]">
          {words}
        </Marquee>
      </div>
      <div className="absolute inset-x-[-10%] top-[34px] rotate-[3deg] border-y-2 border-[#0B0B09] bg-[#FFC21A] py-3 text-[20px] font-black tracking-[-0.02em] text-[#0B0B09] uppercase md:text-[26px]">
        <Marquee speed={30} className="[mask-image:none]">
          {words}
        </Marquee>
      </div>
    </div>
  );
}

/**
 * The reassurance line under an Enroll button. Only true statements: the
 * secure-checkout item appears once a Razorpay payment link is set.
 */
function Trust({ tone, className, list = P.trust.items }: { tone: "dark" | "light"; className?: string; list?: readonly string[] }) {
  const items = [...(P.paymentUrl ? [P.trust.checkout] : []), ...list];
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-semibold", tone === "dark" ? "text-white/70" : "text-[#4A4436]", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5">
          <Check className={cn("size-3", tone === "dark" ? "text-[#FFC21A]" : "text-[#0B0B09]")} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function StartupJobPlaybookPage() {
  const { hero, problem, compare, roles, modules, ai, examples, support, fit, instructor, toolkit, bundle, pricing, faq, final } = P;
  const roleTones = [
    "bg-[#FFC21A] text-[#0B0B09] border-[#0B0B09]",
    "bg-[#0B0B09] text-white border-[#0B0B09]",
    "bg-white text-[#0B0B09] border-[#0B0B09]",
    "bg-[#E4D6BC] text-[#0B0B09] border-[#0B0B09]",
  ];
  const moduleTones = ["bg-[#FFC21A]", "bg-[#FAF5EA]", "bg-[#E9DDC6]", "bg-white", "bg-[#FFC21A]"];

  return (
    <div className={cn(playbookSerif.variable, "min-h-dvh overflow-x-clip bg-[#0B0B09] text-[#0B0B09] antialiased")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      <MetaPixelEvent event="ViewContent" params={{ content_name: P.name, content_category: "course", value: P.price, currency: P.currency }} />

      <main id="main">
        {/* ── Hero ───────────────────────────────────────────────────── */}
        <StackSection first id="top" className="pb-grain overflow-hidden bg-[#0B0B09] text-white" labelledBy="hero-title">
          <OfferBanner />
          <header className={cn(WRAP, "relative z-20 flex items-center justify-between py-4")}>
            <Link href="/" prefetch={false} className="flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-[#FFC21A] focus-visible:outline-none">
              <LogoMark className="size-8" />
              <span className="text-[13px] font-semibold tracking-[0.16em]">
                OPERATOR<span className="text-white/60"> FORGE</span>
              </span>
            </Link>
            <EnrollLink location="header" useOffer className="rounded-full border border-white/30 bg-white/5 px-4 py-2 text-[14px] font-semibold backdrop-blur transition-colors hover:bg-white hover:text-[#0B0B09]">
              {hero.cta}
            </EnrollLink>
          </header>

          {/* Decorative: phones get the tall picture with the art low, wider screens the wide one. Only one downloads. */}
          <picture>
            <source media="(min-width: 640px)" type="image/avif" srcSet="/playbook/hero-desktop.avif" />
            <source media="(min-width: 640px)" srcSet="/playbook/hero-desktop.webp" />
            <source type="image/avif" srcSet="/playbook/hero-mobile.avif" />
            <img
              src="/playbook/hero-mobile.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="absolute bottom-0 left-0 -z-20 aspect-[941/1672] w-full max-w-none object-cover max-sm:[mask-image:linear-gradient(transparent,#000_30%)] sm:inset-0 sm:aspect-auto sm:size-full sm:object-[70%_50%]"
            />
          </picture>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,11,9,0.2)_0%,rgba(11,11,9,0)_40%)] sm:bg-[linear-gradient(90deg,rgba(11,11,9,0.96)_0%,rgba(11,11,9,0.85)_42%,rgba(11,11,9,0.2)_75%,rgba(11,11,9,0)_100%)]"
          />

          <div className={cn(WRAP, "relative z-10 pt-5 pb-[84vw] sm:pb-28 md:pt-12 md:pb-36")}>
            <div className="max-w-[42rem]">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#FFC21A]/60 bg-black/40 py-1.5 pr-3.5 pl-2 text-[12px] font-semibold tracking-[0.14em] uppercase">
                <span className="rounded-full bg-[#FFC21A] px-2 py-0.5 text-[11px] tracking-[0.08em] text-[#0B0B09]">Malayalam</span>
                {hero.label}
              </p>
              <h1 id="hero-title" className="mt-5 text-[clamp(2.6rem,11.4vw,5.6rem)] leading-[0.95] font-black tracking-[-0.05em]">
                <span className="block text-white/55">{hero.h1a}</span>
                <span className="block">
                  {hero.h1b} <Em className="text-[#FFC21A]">{hero.h1em}</Em> {hero.h1c}
                </span>
              </h1>
              <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.5] text-white/85 md:text-[19px]">{hero.sub}</p>

              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 text-[13px] font-semibold text-[#FFC21A]">
                {hero.roles.map((role, i) => (
                  <li key={role} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden className="text-white/35">·</span>}
                    {role}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 grid gap-2.5">
                {hero.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-[16px] font-medium">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#FFC21A] text-[#0B0B09]">
                      <Check />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <CTA label={hero.cta} location="hero" className="w-full sm:w-auto" />
                <p className="text-center text-[14px] text-white/75 sm:text-left">
                  <span className="block text-[22px] leading-none font-black text-white">{PRICE}</span>
                  {hero.priceNote}
                </p>
              </div>
              <Trust tone="dark" className="mt-4" />
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <WatchIntro
                  label={hero.watch}
                  className="inline-flex items-center gap-3 rounded-full py-1 pr-3 text-[15px] font-semibold underline-offset-4 hover:underline"
                />
                <CurriculumLink location="hero" className="inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-white underline decoration-[#FFC21A] decoration-2 underline-offset-[5px]" />
              </div>

              {/* Who teaches it, in the first screen: the credential is the proof we have. */}
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/12 bg-black/45 p-2.5 pr-4 backdrop-blur-sm sm:inline-flex">
                <Image src="/playbook/instructor.webp" alt="" width={96} height={96} className="size-12 shrink-0 rounded-xl object-cover" />
                <p className="text-[14px] leading-snug">
                  <span className="text-white/65">{hero.credit.prefix}</span> <b className="font-bold">{hero.credit.name}</b>
                  <span className="block text-[13px] font-semibold text-[#FFC21A]">{hero.credit.line}</span>
                </p>
              </div>
              <p className="mt-5 max-w-[30rem] text-[14px] leading-snug text-white/70">{hero.audience}</p>
            </div>
          </div>
        </StackSection>

        {/* ── Problem ────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, "pb-dots bg-[#F2EADB] pb-24 md:pb-32")} labelledBy="problem-title">
          <Bands />
          <div className={cn(WRAP, "pt-10 md:pt-16")}>
            <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
              <Reveal>
                <p className={cn(EYEBROW, "text-[#6B6352]")}>Sound familiar?</p>
                <h2 id="problem-title" className={cn(H2, "mt-4")}>
                  Hundreds of applications. <Em>Hardly any replies.</Em>
                </h2>
              </Reveal>

              <Reveal delay={80}>
                <p className="text-[15px] font-semibold text-[#4A4436]">{problem.listingLabel}</p>
                <div className="relative mt-4 rotate-[-1.5deg] rounded-[24px] border-2 border-[#0B0B09] bg-white p-5 shadow-[6px_6px_0_#0B0B09]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#0B0B09] text-[14px] font-black text-[#FFC21A]">FO</span>
                    <div>
                      <p className="text-[17px] leading-tight font-bold">{problem.listingRole}</p>
                      <p className="text-[13px] text-[#6B6352]">Job listing</p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#F2EADB] p-4">
                      <Counter to={problem.views} className="block text-[40px] leading-none font-black tracking-[-0.04em] tabular-nums" />
                      <span className="mt-1 block text-[14px] font-semibold text-[#4A4436]">Views</span>
                    </div>
                    <div className="rounded-2xl bg-[#0B0B09] p-4 text-white">
                      <Counter to={problem.applications} className="block text-[40px] leading-none font-black tracking-[-0.04em] text-[#FFC21A] tabular-nums" />
                      <span className="mt-1 block text-[14px] font-semibold text-white/75">Applications</span>
                    </div>
                  </div>
                  <span aria-hidden className="pb-float absolute -top-4 -right-2 rounded-full border-2 border-[#0B0B09] bg-[#FFC21A] px-3 py-1 text-[13px] font-black [--pb-rot:8deg]">
                    You + 961 others
                  </span>
                </div>
                <p className="mt-6 text-[18px] leading-snug font-semibold">{problem.imagine}</p>
              </Reveal>
            </div>

            <ul className="mt-14 grid gap-3 md:grid-cols-2 md:gap-4">
              {problem.pains.map((pain, i) => (
                <li key={pain}>
                  <Reveal delay={i * 50} className="flex h-full items-start gap-4 rounded-[20px] border-2 border-[#0B0B09]/10 bg-[#FAF5EA] p-4 md:p-5">
                    <span className="font-mono text-[13px] font-bold text-[#8C8370]">0{i + 1}</span>
                    <span className="text-[17px] leading-snug font-semibold">{pain}</span>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-14 max-w-[44rem]">
              <p className="text-[19px] leading-snug text-[#4A4436] md:text-[22px]">{problem.turn}</p>
              <p className="mt-3 text-[clamp(2rem,8vw,3.6rem)] leading-[1.02] font-black tracking-[-0.04em]">
                <span className="pb-mark">{problem.punch}</span>
              </p>
            </Reveal>
          </div>
        </StackSection>

        {/* ── Job-search doctor ──────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "bg-[#FFC21A]")} labelledBy="doctor-title">
          <div className={WRAP}>
            <Reveal>
              <p className={cn(EYEBROW, "inline-block rounded-full bg-[#0B0B09] px-3 py-1 text-[11px] text-[#FFC21A]")}>{P.doctor.eyebrow}</p>
              <h2 id="doctor-title" className={cn(H2, "mt-4")}>
                {P.doctor.h2a} <Em>{P.doctor.h2em}</Em>
              </h2>
              <p className="mt-4 max-w-[30rem] text-[18px] leading-snug font-semibold">{P.doctor.sub}</p>
            </Reveal>
            <JobDoctor />
          </div>
        </StackSection>

        {/* ── Comparison ─────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "pb-grain bg-[#0B0B09] text-white")} labelledBy="compare-title">
          <div className={WRAP}>
            <Reveal>
              <h2 id="compare-title" className={H2}>
                <span className="block text-white/45 line-through decoration-[#FFC21A] decoration-[5px]">{compare.h2a}</span>
                <span className="mt-2 block">
                  {compare.h2b} <Em className="text-[#FFC21A]">{compare.h2em}</Em>
                </span>
              </h2>
            </Reveal>

            <div className="mt-12 hidden grid-cols-2 gap-4 px-5 md:grid">
              <p className={cn(EYEBROW, "text-white/50")}>{compare.oldLabel}</p>
              <p className={cn(EYEBROW, "text-[#FFC21A]")}>{compare.newLabel}</p>
            </div>
            <ul className="mt-10 grid gap-3 md:mt-4">
              {compare.rows.map(([before, after], i) => (
                <li key={after}>
                  <Reveal delay={i * 60} className="grid overflow-hidden rounded-[22px] border border-white/12 md:grid-cols-2">
                    <div className="flex items-center gap-3 bg-white/[0.04] px-5 py-4">
                      <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full border border-white/30 text-[13px] text-white/50">
                        ×
                      </span>
                      <span className="text-[16px] text-white/55 line-through decoration-white/40">
                        <span className="sr-only">{compare.oldLabel}: </span>
                        {before}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-[#FFC21A] px-5 py-4 text-[#0B0B09]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0B0B09] text-[#FFC21A]">
                        <Check />
                      </span>
                      <span className="text-[17px] leading-snug font-bold">
                        <span className="sr-only">{compare.newLabel}: </span>
                        {after}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[32rem] text-[18px] leading-snug text-white/80">{compare.note}</p>
              <div className="md:text-right">
                <CTA label={compare.cta} location="compare" className="w-full md:w-auto" />
                <Trust tone="dark" className="mt-3 md:justify-end" />
              </div>
            </Reveal>
          </div>
        </StackSection>

        {/* ── Roles ──────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "bg-[#FAF5EA]")} labelledBy="roles-title">
          <div className={WRAP}>
            <Reveal className="md:flex md:items-end md:justify-between md:gap-10">
              <div>
                <h2 id="roles-title" className={H2}>
                  {roles.h2a} <Em>{roles.h2em}</Em>
                </h2>
                <p className="mt-5 max-w-[30rem] text-[18px] leading-snug font-semibold">{roles.sub}</p>
              </div>
              <p className="mt-4 text-[16px] text-[#4A4436] md:mt-0 md:mb-1 md:max-w-[16rem]">{roles.lead}</p>
            </Reveal>
          </div>

          {/* Sliding cards: a swipeable rail on phones, a grid from tablet up. */}
          <div className={cn(WRAP, "mt-8 max-md:px-0")}>
            <ul className="pb-noscroll flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pt-2 pb-6 max-md:scroll-px-4 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
              {roles.items.map((role, i) => (
                <li
                  key={role.title}
                  className={cn(
                    "flex min-h-[19rem] w-[74vw] max-w-[20rem] shrink-0 snap-start flex-col rounded-[26px] border-2 p-5 transition-transform duration-300 md:w-auto md:max-w-none md:hover:-translate-y-1.5",
                    roleTones[i % roleTones.length],
                    i % 2 === 1 ? "md:rotate-[1deg]" : "md:-rotate-[1deg]",
                  )}
                >
                  <span className="font-mono text-[13px] font-bold opacity-70">{String(i + 1).padStart(2, "0")} / 08</span>
                  <h3 className="mt-auto text-[28px] leading-[1.02] font-black tracking-[-0.035em]">{role.title}</h3>
                  <p className="mt-3 text-[15px] leading-snug opacity-80">{role.body}</p>
                </li>
              ))}
            </ul>
            <p aria-hidden className="flex items-center gap-2 px-4 text-[13px] font-semibold text-[#6B6352] md:hidden">
              {roles.swipe}
              <Arrow className="pb-nudge size-4" />
            </p>
          </div>

          <div className={WRAP}>
            <Reveal className="mt-10 max-w-[38rem] rounded-[22px] border-2 border-[#0B0B09] bg-[#FFC21A] p-5 text-[17px] leading-snug font-semibold shadow-[5px_5px_0_#0B0B09]">
              {roles.note}
            </Reveal>
          </div>
        </StackSection>

        {/* ── Modules ────────────────────────────────────────────────── */}
        <StackSection id="modules" className={cn(CARD, PAD, "pb-grain bg-[#0B0B09] text-white")} labelledBy="modules-title">
          <div className={WRAP}>
            <Reveal>
              <h2 id="modules-title" className={H2}>
                {modules.h2a}
                <br />
                {modules.h2b} <Em className="text-[#FFC21A]">{modules.h2em}</Em>
              </h2>
            </Reveal>

            {/* Sliding card stack: each module pins and the next slides over it. */}
            <ol className="mt-12 grid gap-5 md:gap-8">
              {modules.items.map((mod, i) => (
                <PinCard
                  key={mod.title}
                  index={i}
                  className={cn(
                    "rounded-[28px] border-2 border-[#0B0B09] p-5 text-[#0B0B09] shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)] md:p-9",
                    moduleTones[i],
                  )}
                >
                  <div className="md:grid md:grid-cols-[1.1fr_1fr] md:gap-10">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className={cn(EYEBROW, "rounded-full bg-[#0B0B09] px-3 py-1 text-[11px] text-[#FFC21A]")}>Module {String(i + 1).padStart(2, "0")}</p>
                        <span aria-hidden className="-mt-2 text-[56px] leading-none font-black tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_#0B0B09] md:text-[88px]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[26px] leading-[1.04] font-black tracking-[-0.035em] md:text-[38px]">{mod.title}</h3>
                      <p className="pb-serif mt-2 text-[22px] leading-tight italic md:text-[28px]">{mod.question}</p>
                    </div>
                    <div className="mt-5 md:mt-0">
                      <ul className="grid gap-2">
                        {mod.points.map((point) => (
                          <li key={point} className="flex gap-3 text-[15px] leading-snug md:text-[16px]">
                            <span aria-hidden className="mt-[7px] size-2 shrink-0 rotate-45 bg-[#0B0B09]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      {mod.shots.length > 0 && (
                        <div className={cn("mt-4 grid gap-2", mod.shots.length > 1 && "grid-cols-2")}>
                          {mod.shots.map((shot) => (
                            <div key={shot.src} className="overflow-hidden rounded-xl border-2 border-[#0B0B09] bg-white">
                              <div aria-hidden className="flex gap-1 border-b border-black/10 px-2 py-1.5">
                                <span className="size-1.5 rounded-full bg-black/25" />
                                <span className="size-1.5 rounded-full bg-black/25" />
                                <span className="size-1.5 rounded-full bg-black/25" />
                              </div>
                              <Image src={shot.src} alt={shot.alt} width={1100} height={480} sizes="(min-width: 768px) 280px, 45vw" className="h-[4.5rem] w-full object-cover object-top md:h-28" />
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="mt-4 rounded-2xl bg-[#0B0B09] px-4 py-3 text-[15px] leading-snug text-white">
                        <span className="mr-1 font-bold text-[#FFC21A]">{modules.outcomeLabel}:</span>
                        {mod.outcome}
                      </p>
                    </div>
                  </div>
                </PinCard>
              ))}
            </ol>

            <Reveal className="mt-12 flex flex-col items-center gap-4">
              <CTA label={modules.cta} location="modules" className="w-full md:w-auto" />
              <Trust tone="dark" className="justify-center" />
              <CurriculumLink location="modules" className="mt-1 inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-white underline decoration-[#FFC21A] decoration-2 underline-offset-[5px]" />
            </Reveal>
          </div>
        </StackSection>

        {/* ── AI ─────────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "bg-[#FFC21A]")} labelledBy="ai-title">
          <div className={WRAP}>
            <div className="md:grid md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
              <Reveal>
                <h2 id="ai-title" className={H2}>
                  {ai.h2a} <Em>{ai.h2em}</Em>
                </h2>
                <p className="mt-5 text-[18px] font-semibold">{ai.lead}</p>
              </Reveal>
              <div aria-hidden className="mt-8 flex flex-wrap gap-3 md:mt-0 md:justify-end">
                {ai.tools.map((tool, i) => (
                  <span
                    key={tool}
                    style={{ ["--pb-rot" as string]: `${[-6, 4, -3][i]}deg`, animationDelay: `${i * 0.6}s` }}
                    className="pb-float rounded-full border-2 border-[#0B0B09] bg-[#0B0B09] px-5 py-2.5 text-[22px] font-black tracking-[-0.03em] text-[#FFC21A] shadow-[4px_4px_0_rgba(0,0,0,0.25)] even:bg-white even:text-[#0B0B09]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ai.uses.map((use, i) => (
                <li key={use}>
                  <Reveal delay={i * 50} className="flex h-full items-center gap-4 rounded-[20px] border-2 border-[#0B0B09] bg-[#FAF5EA] p-4 md:p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0B0B09] font-mono text-[14px] font-bold text-[#FFC21A]">{i + 1}</span>
                    <span className="text-[17px] leading-snug font-bold">{use}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-10 max-w-[36rem] text-[19px] leading-snug font-semibold">{ai.note}</Reveal>
          </div>
        </StackSection>

        {/* ── Examples ───────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "pb-dots bg-[#F2EADB]")} labelledBy="examples-title">
          <div className={WRAP}>
            <Reveal>
              <h2 id="examples-title" className={H2}>
                {examples.h2a} <Em>{examples.h2em}</Em>
              </h2>
              <p className="mt-5 max-w-[34rem] text-[18px] leading-snug text-[#4A4436]">{examples.lead}</p>
            </Reveal>
            <p className="mt-10 text-[16px] font-bold">{examples.seeHow}</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {examples.items.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 60} className="flex h-full items-center gap-4 rounded-[20px] bg-[#0B0B09] p-5 text-white">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#FFC21A] text-[#0B0B09]">
                      <Check className="size-4" />
                    </span>
                    <span className="text-[17px] leading-snug font-semibold">{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-14">
              <p className="text-[19px] text-[#4A4436] md:text-[22px]">{examples.turn}</p>
              <p className="mt-2 text-[clamp(2.4rem,10vw,5rem)] leading-[0.98] font-black tracking-[-0.05em]">
                <Em>{examples.punch}</Em>
              </p>
            </Reveal>
          </div>
        </StackSection>

        {/* ── Support ────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "pb-grain bg-[#0B0B09] text-white")} labelledBy="support-title">
          <div className={WRAP}>
            <Reveal>
              <h2 id="support-title" className={H2}>
                {support.h2.replace("alone.", "")}
                <Em className="text-[#FFC21A]">alone.</Em>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.3fr]">
              <Reveal className="flex flex-col rounded-[28px] bg-[#FFC21A] p-6 text-[#0B0B09] md:p-8">
                <p className="flex items-center gap-2 text-[13px] font-bold tracking-[0.12em] uppercase">
                  <span className="pb-live size-2.5 rounded-full bg-[#FF3B30]" />
                  Live · {support.qa.tag}
                </p>
                <h3 className="mt-6 text-[32px] leading-[1] font-black tracking-[-0.04em] md:text-[40px]">{support.qa.title}</h3>
                <p className="mt-4 text-[17px] leading-snug">{support.qa.body}</p>
                <p className="mt-auto pt-6 text-[18px] font-bold">{support.qa.line}</p>
              </Reveal>
              <Reveal delay={80} className="rounded-[28px] bg-[#F2EADB] p-6 text-[#0B0B09] md:p-8">
                <p className="inline-block rounded-full bg-[#0B0B09] px-3 py-1 text-[12px] font-bold tracking-[0.12em] text-[#FFC21A] uppercase">{support.community.tag}</p>
                <h3 className="mt-5 text-[28px] leading-[1.02] font-black tracking-[-0.035em] md:text-[34px]">{support.community.title}</h3>
                <p className="mt-3 text-[16px] leading-snug text-[#4A4436]">{support.community.body}</p>
                <ul className="mt-5 grid gap-2.5">
                  {support.community.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[16px] leading-snug font-medium">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#0B0B09] text-[#FFC21A]">
                        <Check className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="mt-10 text-[22px] leading-snug font-bold md:text-[28px]">
              <span className="text-[#FFC21A]">{support.punch.split(". ")[0]}.</span> {support.punch.split(". ")[1]}
            </Reveal>
          </div>
        </StackSection>

        {/* ── Fit ────────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "bg-[#FAF5EA]")} labelledBy="fit-title">
          <div className={cn(WRAP, "relative")}>
            <Reveal>
              <h2 id="fit-title" className={H2}>
                {fit.h2a} <Em>{fit.h2em}</Em>
              </h2>
              <p className="mt-6 text-[18px] font-bold">{fit.yes}</p>
            </Reveal>
            <ul className="mt-5 grid gap-3">
              {fit.items.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 50} className="flex items-center gap-4 border-b-2 border-[#0B0B09]/10 pb-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-[#0B0B09] bg-[#FFC21A]">
                      <Check className="size-4" />
                    </span>
                    <span className="text-[18px] leading-snug font-semibold md:text-[20px]">{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-10">
              <p className="pb-float inline-block rounded-2xl border-2 border-[#0B0B09] bg-[#0B0B09] px-5 py-3 text-[20px] font-black tracking-[-0.02em] text-[#FFC21A] shadow-[5px_5px_0_#FFC21A] [--pb-rot:-3deg]">
                {fit.sticker}
              </p>
            </Reveal>
          </div>
        </StackSection>

        {/* ── Instructor ─────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "pb-grain bg-[#0B0B09] text-white")} labelledBy="instructor-title">
          <div className={cn(WRAP, "grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16")}>
            <Reveal className="relative mx-auto w-full max-w-[26rem]">
              <Image
                src={instructor.photo}
                alt={`${instructor.name}, ${instructor.role}`}
                width={720}
                height={720}
                sizes="(min-width: 768px) 416px, 92vw"
                className="aspect-square w-full rounded-[32px] border-2 border-[#FFC21A] object-cover"
              />
              <div className="absolute -bottom-5 -left-2 rotate-[-5deg] rounded-2xl border-2 border-[#0B0B09] bg-[#FFC21A] px-4 py-2 text-[#0B0B09] shadow-[4px_4px_0_#F2EADB]">
                <span className="block text-[34px] leading-none font-black tracking-[-0.04em]">{instructor.years}</span>
                <span className="block text-[12px] font-bold">years</span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <p className={cn(EYEBROW, "text-[#FFC21A]")}>{instructor.eyebrow}</p>
              <h2 id="instructor-title" className="mt-3 text-[clamp(2.6rem,11vw,4.6rem)] leading-[0.95] font-black tracking-[-0.05em]">
                {instructor.name}
              </h2>
              <p className="pb-serif mt-2 text-[24px] italic text-white/80">{instructor.role}</p>
              <p className="mt-6 text-[20px] leading-snug font-bold">
                <span className="text-[#FFC21A]">{instructor.years}</span> {instructor.yearsLabel}
              </p>
              <ul className="mt-5 grid gap-3">
                {instructor.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[16px] leading-snug">
                    <span aria-hidden className="mt-[7px] size-2 shrink-0 rotate-45 bg-[#FFC21A]" />
                    {point}
                  </li>
                ))}
              </ul>
              {instructor.body.map((para) => (
                <p key={para.slice(0, 24)} className="mt-5 text-[16px] leading-[1.6] text-white/75">
                  {para}
                </p>
              ))}
            </Reveal>
          </div>
        </StackSection>

        {/* ── Toolkit ────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "pb-dots bg-[#F2EADB]")} labelledBy="toolkit-title">
          <div className={cn(WRAP, "md:grid md:grid-cols-2 md:items-start md:gap-16")}>
            <Reveal>
              <h2 id="toolkit-title" className={H2}>
                {toolkit.h2a} <Em>{toolkit.h2em}</Em>
              </h2>
              <p className="mt-5 text-[18px] font-semibold">{toolkit.lead}</p>
              <div className="mt-10 hidden md:block">
                <p className="text-[20px] text-[#4A4436]">{toolkit.turn}</p>
                <p className="mt-2 text-[40px] leading-[1] font-black tracking-[-0.04em]">
                  <span className="pb-mark">{toolkit.punch}</span>
                </p>
              </div>
            </Reveal>
            {/* A ticket: the toolkit as a checklist you walk away holding. */}
            <Reveal delay={80} className="mt-8 md:mt-0">
              <div className="relative rotate-[1deg] rounded-[24px] border-2 border-[#0B0B09] bg-white p-5 shadow-[7px_7px_0_#0B0B09] md:p-7">
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#0B0B09]/25 pb-4">
                  <p className={cn(EYEBROW, "text-[11px]")}>Your toolkit</p>
                  <p className="font-mono text-[12px] font-bold text-[#6B6352]">7 / 7</p>
                </div>
                <ol className="mt-2">
                  {toolkit.items.map((item, i) => (
                    <li key={item} className="flex items-center gap-3 border-b border-[#0B0B09]/8 py-3 last:border-0">
                      <span className="font-mono text-[12px] font-bold text-[#8C8370]">0{i + 1}</span>
                      <span className="flex-1 text-[17px] leading-snug font-semibold">{item}</span>
                      <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#FFC21A]">
                        <Check />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal className="mt-12 md:hidden">
              <p className="text-[19px] text-[#4A4436]">{toolkit.turn}</p>
              <p className="mt-2 text-[34px] leading-[1.02] font-black tracking-[-0.04em]">
                <span className="pb-mark">{toolkit.punch}</span>
              </p>
            </Reveal>
          </div>
        </StackSection>

        {/* ── Pricing ────────────────────────────────────────────────── */}
        <StackSection id="pricing" className={cn(CARD, PAD, "pb-grain bg-[#0B0B09] text-white")} labelledBy="pricing-title">
          <div className={cn(WRAP, "md:grid md:grid-cols-2 md:items-center md:gap-16")}>
            <Reveal>
              <h2 id="pricing-title" className={H2}>
                {pricing.h2a} <Em className="text-[#FFC21A]">{pricing.h2em}</Em>
              </h2>
              <p className="mt-6 hidden max-w-[26rem] text-[18px] leading-snug text-white/75 md:block">{pricing.line}</p>
            </Reveal>
            <Reveal delay={80} className="mt-10 md:mt-0">
              <div className="relative rounded-[30px] border-2 border-[#0B0B09] bg-[#FAF5EA] p-6 text-[#0B0B09] shadow-[0_0_0_6px_#FFC21A] md:p-8">
                <p className="text-[15px] font-bold">{pricing.card}</p>
                <p className="mt-3 flex items-end gap-3">
                  <span className="text-[64px] leading-[0.85] font-black tracking-[-0.06em]">{PRICE}</span>
                  <span className="pb-1 text-[15px] font-semibold text-[#4A4436]">{pricing.priceNote}</span>
                </p>
                <ul className="mt-6 grid gap-2.5 border-t-2 border-dashed border-[#0B0B09]/20 pt-5">
                  {pricing.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-[16px] leading-snug font-medium">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#FFC21A]">
                        <Check className="size-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <OfferStrip />
                <CTA label={pricing.cta} location="pricing" tone="light" className="mt-5 w-full" />
                <Trust tone="light" className="mt-3 justify-center" />
              </div>
            </Reveal>
            <p className="mt-8 text-center text-[16px] leading-snug text-white/75 md:hidden">{pricing.line}</p>
          </div>

          {/* The Playbook + live sprint bundle. Hidden once the sprint's enrolment closes. */}
          <BundleGate>
            <div id={bundle.id} className={cn(WRAP, "mt-16 scroll-mt-6 md:mt-24")}>
              <Reveal className="overflow-hidden rounded-[30px] border-2 border-[#FFC21A] bg-[#FFC21A] text-[#0B0B09] md:grid md:grid-cols-[1.15fr_1fr]">
                <div className="p-6 md:p-10">
                  <p className={cn(EYEBROW, "inline-block rounded-full bg-[#0B0B09] px-3 py-1 text-[11px] text-[#FFC21A]")}>{bundle.eyebrow}</p>
                  <h3 className="mt-4 text-[clamp(2rem,8.4vw,3.4rem)] leading-[0.98] font-black tracking-[-0.045em]">
                    {bundle.h3a} <Em>{bundle.h3em}</Em>
                  </h3>
                  <p className="mt-4 text-[17px] leading-snug font-bold">{bundle.name}</p>
                  <p className="mt-1 text-[16px] leading-snug">{bundle.sub}</p>
                  <dl className="mt-6 grid gap-0 border-t-2 border-[#0B0B09]">
                    {bundle.facts.map((fact) => (
                      <div key={fact.k} className="grid grid-cols-[5.5rem_1fr] gap-3 border-b-2 border-[#0B0B09]/15 py-2.5 text-[15px] leading-snug">
                        <dt className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">{fact.k}</dt>
                        <dd className="font-bold">{fact.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">{bundle.outcomesLabel}</p>
                  <ul className="mt-2 grid gap-2">
                    {bundle.outcomes.map((item) => (
                      <li key={item} className="flex gap-3 text-[16px] leading-snug font-medium">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#0B0B09] text-[#FFC21A]">
                          <Check className="size-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[14px] leading-snug font-semibold">{bundle.audience}</p>
                </div>

                <div className="m-2 flex flex-col justify-center rounded-[24px] bg-[#0B0B09] p-6 text-white md:m-3 md:p-8">
                  <ul className="grid gap-2 text-[15px]">
                    <li className="flex justify-between gap-4 border-b border-white/15 pb-2">
                      <span className="text-white/80">{bundle.playbookLabel}</span>
                      <b>{inr(bundle.playbookPrice)}</b>
                    </li>
                    <li className="flex justify-between gap-4 border-b border-white/15 pb-2">
                      <span className="text-white/80">{bundle.sprintLabel}</span>
                      <b>{inr(bundle.sprintPrice)}</b>
                    </li>
                  </ul>
                  <p className="mt-5 text-[13px] font-semibold tracking-[0.14em] text-white/60 uppercase">Bundle price</p>
                  <p className="mt-1 text-[60px] leading-[0.85] font-black tracking-[-0.06em] text-[#FFC21A]">{inr(bundle.price)}</p>
                  <BundleLink
                    location="bundle"
                    className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#FFC21A] px-5 text-[17px] font-extrabold text-[#0B0B09] transition-transform active:translate-y-[2px]"
                  >
                    {bundle.cta} — {inr(bundle.price)} <Arrow />
                  </BundleLink>
                  <Trust tone="dark" list={bundle.trust} className="mt-3 justify-center" />
                  <BrochureLink
                    location="bundle"
                    className="mt-5 inline-flex items-center justify-center gap-2 py-1 text-[15px] font-semibold text-white underline decoration-[#FFC21A] decoration-2 underline-offset-[5px]"
                  />
                  <p className="mt-4 text-center text-[12px] leading-snug text-white/55">{bundle.note}</p>
                </div>
              </Reveal>
            </div>
          </BundleGate>
        </StackSection>

        {/* ── FAQ ────────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, PAD, "bg-[#FAF5EA]")} labelledBy="faq-title">
          <div className={cn(WRAP, "md:grid md:grid-cols-[0.8fr_1.2fr] md:gap-16")}>
            <Reveal>
              <h2 id="faq-title" className={H2}>
                Frequently asked <Em>questions</Em>
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-3 md:mt-0">
              {faq.items.map((item) => (
                <details key={item.q} className="group rounded-[20px] border-2 border-[#0B0B09] bg-white open:bg-[#FFC21A]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[17px] leading-snug font-bold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0B0B09] text-[20px] leading-none text-[#FFC21A] transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-[16px] leading-[1.55]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </StackSection>

        {/* ── Final ──────────────────────────────────────────────────── */}
        <StackSection className={cn(CARD, "bg-[#FFC21A] pt-16 pb-36 md:pt-24 md:pb-40")} labelledBy="final-title">
          <div className={WRAP}>
            <Reveal>
              <h2 id="final-title" className="text-[clamp(2.3rem,9.5vw,5.2rem)] leading-[0.98] font-black tracking-[-0.045em]">
                {final.h2}
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-2">
              {final.lines.map((line, i) => (
                <li key={line}>
                  <Reveal delay={i * 90} className="flex items-center gap-4 border-t-2 border-[#0B0B09] py-3 text-[26px] font-black tracking-[-0.03em] md:text-[40px]">
                    <span className="font-mono text-[14px] font-bold">0{i + 1}</span>
                    {line}
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-12 rounded-[28px] bg-[#0B0B09] p-6 text-white md:flex md:items-center md:justify-between md:gap-10 md:p-10">
              <div>
                <p className="text-[26px] leading-tight font-black tracking-[-0.03em] md:text-[34px]">{final.name}</p>
                <p className="pb-serif mt-2 text-[20px] leading-snug italic text-white/80 md:text-[24px]">{final.tagline}</p>
              </div>
              <div className="mt-6 md:mt-0 md:shrink-0">
                <CTA label={final.cta} location="final" className="w-full md:w-auto" />
                <Trust tone="dark" className="mt-3 justify-center md:justify-start" />
              </div>
            </Reveal>

            <footer className="mt-14 flex flex-col gap-4 border-t-2 border-[#0B0B09]/20 pt-6 text-[14px] font-medium md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} Operator Forge</p>
              <nav aria-label="Legal and contact" className="flex flex-wrap gap-x-5 gap-y-2">
                <a href={whatsappUrl("Hi, I have a question about The Startup Job Playbook.")} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  WhatsApp us
                </a>
                <Link href="/privacy" prefetch={false} className="underline underline-offset-4">
                  Privacy
                </Link>
                <Link href="/terms" prefetch={false} className="underline underline-offset-4">
                  Terms
                </Link>
              </nav>
            </footer>
          </div>
        </StackSection>
      </main>

      <StickyBar heroId="top" />
      <DiscountPopup />
    </div>
  );
}
