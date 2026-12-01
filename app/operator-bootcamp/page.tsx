import type { Metadata, Viewport } from "next";
import Image from "next/image";

import { AnchorLink } from "@/components/bootcamp/anchor-link";
import { BootcampHeader } from "@/components/bootcamp/bootcamp-header";
import { Icon, MentorCard, StatCard, Step, WeekCard } from "@/components/bootcamp/cards";
import { CTAButton } from "@/components/bootcamp/cta-button";
import { Faq } from "@/components/bootcamp/faq";
import { FounderVideo } from "@/components/bootcamp/founder-video";
import { PlaceholderWarning } from "@/components/bootcamp/placeholder-warning";
import { Reveal } from "@/components/bootcamp/reveal";
import { CONTAINER, HAIRLINE, Headline, MUTED, Section } from "@/components/bootcamp/section";
import { StickyMobileCTA } from "@/components/bootcamp/sticky-mobile-cta";
import { LightCanvas } from "@/components/offer/offer-client";
import { BOOTCAMP, MENTORS, unfilledPlaceholders } from "@/lib/constants/operator-bootcamp";
import { cn } from "@/lib/utils";

const PATH = "/operator-bootcamp";

export const metadata: Metadata = {
  title: { absolute: BOOTCAMP.meta.title },
  description: BOOTCAMP.meta.description,
  alternates: { canonical: PATH },
  openGraph: { title: BOOTCAMP.meta.title, description: BOOTCAMP.meta.description, url: PATH, type: "website", siteName: BOOTCAMP.brand.name },
  twitter: { card: "summary_large_image", title: BOOTCAMP.meta.title, description: BOOTCAMP.meta.description },
};

export const viewport: Viewport = { themeColor: "#FAFAF7", colorScheme: "light" };

/** FAQPage structured data. Answers still in [brackets] are left out until they are written. */
function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BOOTCAMP.faq.items
      .filter((item) => !/\[[^\]]+\]/.test(item.a))
      .map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}

const title = (id: string) => `${id}-title`;

export default function OperatorBootcampPage() {
  const { hero, founder, proof, fit, curriculum, method, simulation, pathway, mentors, fee, admissions, faq, final, footer } = BOOTCAMP;

  const founderPoints = founder.points.map((point) => (
    <li key={point} className="flex gap-3 text-[17px] leading-snug">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ember-500">
        <Icon name="yes" className="size-3.5" />
      </span>
      {point}
    </li>
  ));

  return (
    <div className="min-h-dvh bg-[#FAFAF7] text-[#111111] antialiased">
      <LightCanvas />
      <PlaceholderWarning heading={BOOTCAMP.placeholderWarning} items={unfilledPlaceholders()} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />

      <BootcampHeader />

      <main id="main">
        {/* ── 4.1 Hero ─────────────────────────────────────────────────── */}
        <section id={hero.id} aria-labelledby={title(hero.id)} className="relative isolate scroll-mt-16 overflow-hidden bg-[#0A0C0F] pt-6 pb-[82vw] text-white sm:pb-20 md:pt-16 md:pb-24 lg:min-h-[46rem]">
          {/* Decorative. Phones get the tall picture, set low so the team shows under the text; wider screens the wide one. Only one is downloaded. */}
          <picture>
            <source media="(min-width: 640px)" type="image/avif" srcSet="/bootcamp/hero-desktop.avif" />
            <source media="(min-width: 640px)" srcSet="/bootcamp/hero-desktop.webp" />
            <source type="image/avif" srcSet="/bootcamp/hero-mobile.avif" />
            <img
              src="/bootcamp/hero-mobile.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="absolute bottom-[-30vw] left-[-6%] -z-20 aspect-[941/1672] w-[112%] max-w-none object-cover max-sm:[mask-image:linear-gradient(transparent,#000_32%)] sm:inset-0 sm:aspect-auto sm:size-full sm:object-[62%_50%]"
            />
          </picture>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,10,13,0.5)_0%,rgba(8,10,13,0.5)_calc(100%-100vw),rgba(8,10,13,0.62)_calc(100%-84vw),rgba(8,10,13,0)_calc(100%-62vw))] sm:bg-[linear-gradient(90deg,rgba(8,10,13,0.92)_0%,rgba(8,10,13,0.82)_45%,rgba(8,10,13,0.6)_100%)] lg:bg-[linear-gradient(90deg,rgba(8,10,13,0.92)_0%,rgba(8,10,13,0.82)_32%,rgba(8,10,13,0.3)_60%,rgba(8,10,13,0)_85%)]"
          />
          <div className={CONTAINER}>
            <div className="max-w-[52rem]">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-black/30 px-3 py-1 text-[13px] font-semibold">
                <span aria-hidden className="size-2 rounded-full bg-ember-500 shadow-[0_0_0_3px_rgba(245,196,0,0.25)]" />
                {hero.eyebrow}
              </p>
              <p className="mt-6 hidden font-mono text-[12px] tracking-[0.18em] text-white/75 uppercase md:block">{hero.title}</p>
              <Headline id={title(hero.id)} as="h1" dark parts={hero.h1} className="mt-4 max-[439px]:min-h-[3lh] md:mt-3" />
              <p className="mt-4 max-w-[34rem] text-[17px] leading-[1.55] text-white/90 md:mt-6 md:text-[19px]">{hero.subhead}</p>

              {/* On phones the subhead and the button already say this; the space goes to the internship assurance. */}
              <ul className="mt-5 hidden gap-2 sm:flex sm:flex-wrap">
                {hero.chips.map((chip) => (
                  <li key={chip.label} className="flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3 py-1.5 text-[14px] font-medium">
                    <Icon name={chip.icon} className="size-4 shrink-0" />
                    {chip.label}
                  </li>
                ))}
              </ul>

              <p className="mt-5 flex max-w-[34rem] items-start gap-2 rounded-xl border border-ember-500/80 bg-black/55 px-3 py-2 text-[14px] leading-snug text-white sm:mt-4">
                <Icon name="assured" className="mt-px size-[18px] shrink-0 text-ember-500" />
                <span>
                  <strong className="font-bold text-ember-500">{hero.assurance.strong}</strong> {hero.assurance.rest}
                </span>
              </p>
              <p className="mt-2 flex max-w-[34rem] items-start gap-2 rounded-xl bg-white px-3 py-2 text-[14px] leading-snug text-[#111111]">
                <Icon name="scholarship" className="mt-px size-[18px] shrink-0" />
                <span>
                  <strong className="font-bold">{hero.scholarship.strong}</strong> {hero.scholarship.rest}
                </span>
              </p>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                <CTAButton label={hero.cta} location={hero.id} variant="onDark" className="w-full sm:w-auto" />
                <AnchorLink
                  href={hero.secondary.href}
                  className="hidden rounded-md text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ember-500 focus-visible:outline-none sm:inline"
                >
                  {hero.secondary.label}
                </AnchorLink>
              </div>
              <p className="mt-3 text-[14px] leading-snug font-medium text-white">{hero.microcopy}</p>
              <AnchorLink
                href={hero.secondary.href}
                className="mt-3 inline-block rounded-md text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ember-500 focus-visible:outline-none sm:hidden"
              >
                {hero.secondary.label}
              </AnchorLink>
            </div>
          </div>
        </section>

        {/* ── Section 1: the founder's video ───────────────────────────── */}
        <Section id={founder.id} labelledBy={title(founder.id)}>
          <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
            <div className="md:col-span-7">
              <p className="font-mono text-[12px] tracking-[0.16em] text-[#5C5C57] uppercase">{founder.eyebrow}</p>
              <Headline id={title(founder.id)} parts={founder.h2} className="mt-3" />
              <p className={cn("mt-5 max-w-[36rem] text-[17px] leading-[1.6] md:text-[18px]", MUTED)}>{founder.lede}</p>
              <ul className="mt-6 hidden max-w-[36rem] gap-4 md:grid">{founderPoints}</ul>
              <p className="mt-7 hidden max-w-[36rem] text-[19px] leading-snug font-semibold tracking-[-0.015em] md:block">{founder.line}</p>
              <div className="mt-7 hidden md:block">
                <CTAButton label={founder.cta} location={founder.id} />
              </div>
            </div>
            <figure className="md:col-span-5">
              <FounderVideo src={founder.video.src} poster={founder.video.poster} title={founder.video.title} playLabel={founder.video.play} />
              <figcaption className="mt-4 text-center">
                <span className="block text-[15px] font-semibold">{founder.video.caption}</span>
                <span className={cn("mt-0.5 block text-[13px]", MUTED)}>{founder.video.note}</span>
              </figcaption>
            </figure>
            {/* On phones the video comes straight after the headline, and the details follow it. */}
            <div className="md:hidden">
              <ul className="grid gap-4">{founderPoints}</ul>
              <p className="mt-7 text-[19px] leading-snug font-semibold tracking-[-0.015em]">{founder.line}</p>
              <CTAButton label={founder.cta} location={founder.id} className="mt-7 w-full" />
            </div>
          </div>
        </Section>

        {/* ── 4.2 Proof strip ──────────────────────────────────────────── */}
        <section id={proof.id} aria-labelledby={title(proof.id)} className="pb-16 md:pb-24">
          <h2 id={title(proof.id)} className="sr-only">
            {proof.heading}
          </h2>
          <div className={CONTAINER}>
            <Reveal>
              {/* Scrolls sideways on phones, inside its own box, by design. */}
              <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
                {proof.stats.map((stat) => (
                  <li key={stat.label} className={cn("shrink-0 md:shrink", "highlight" in stat && stat.highlight && "md:col-span-2")}>
                    <StatCard value={stat.value} label={stat.label} highlight={"highlight" in stat && stat.highlight} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── Section 2: mentors ───────────────────────────────────────── */}
        <Section id={mentors.id} labelledBy={title(mentors.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <Headline id={title(mentors.id)} parts={mentors.h2} />
            <p className={cn("mt-5 max-w-[40rem] text-[17px] leading-[1.6] md:text-[18px]", MUTED)}>{mentors.sub}</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {MENTORS.map((mentor, index) => (
              <li key={`${mentor.name}-${mentor.role}`}>
                <Reveal delay={(index % 5) * 60} className="h-full">
                  <MentorCard mentor={mentor} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── Section 3: less watching, more doing ─────────────────────── */}
        <Section id={method.id} labelledBy={title(method.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <Headline id={title(method.id)} parts={method.h2} />
            <p className={cn("mt-5 max-w-[40rem] text-[17px] leading-[1.6] md:text-[18px]", MUTED)}>{method.intro}</p>
          </Reveal>

          {/* A typical day: live sessions in the morning, missions in the afternoon. */}
          <Reveal>
            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#111111] bg-white p-4 sm:flex-row sm:items-stretch sm:p-2">
              <p className="px-2 font-mono text-[12px] tracking-[0.16em] text-[#5C5C57] uppercase sm:self-center sm:pl-4">{method.schedule.label}</p>
              {method.schedule.blocks.map((block, index) => (
                <div key={block.time} className={cn("flex items-baseline gap-3 rounded-xl px-4 py-3 sm:flex-1", index === 0 ? "bg-ember-500" : "bg-[#F3F1EA]")}>
                  <span className="text-[24px] leading-none font-bold tracking-[-0.03em] tabular-nums">{block.hours}</span>
                  <span className="text-[15px] leading-snug">
                    <span className="font-semibold">{block.time}</span> · {block.what}
                  </span>
                </div>
              ))}
              <p className="flex items-center justify-center rounded-xl bg-[#111111] px-4 py-3 text-[15px] font-semibold text-white">{method.schedule.days}</p>
            </div>
          </Reveal>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {method.cards.map((card, index) => (
              <li key={card.title}>
                <Reveal delay={index * 70} className="h-full">
                  <div className={cn("h-full rounded-2xl border bg-white p-6", HAIRLINE)}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-xl bg-[#111111] text-ember-500">
                        <Icon name={card.icon} className="size-5" />
                      </span>
                      {"badge" in card ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ember-500 px-2.5 py-1 text-[12px] font-semibold text-[#111111]">
                          <span aria-hidden className="size-1.5 rounded-full bg-[#111111]" />
                          {card.badge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-5 text-[19px] font-bold tracking-[-0.02em]">{card.title}</h3>
                    <p className={cn("mt-2 text-[16px] leading-relaxed", MUTED)}>{card.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <h3 className="mt-14 max-w-3xl text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.15] font-bold tracking-[-0.03em]">{method.challenges.title}</h3>
          </Reveal>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {method.challenges.items.map((challenge, index) => (
              <li key={challenge.number}>
                <Reveal delay={index * 80} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-[#111111] bg-white p-6 md:p-8">
                    <p className="font-mono text-[12px] tracking-[0.16em] text-[#5C5C57] uppercase">
                      {method.challenges.challengeLabel} {challenge.number}
                    </p>
                    <h4 className="mt-3 text-[24px] leading-tight font-bold tracking-[-0.03em]">
                      {challenge.company} <span className="text-[#5C5C57]">· {challenge.name}</span>
                    </h4>
                    <p className="mt-4 text-[17px] leading-snug font-medium italic">{challenge.hook}</p>
                    <p className={cn("mt-3 text-[16px] leading-relaxed", MUTED)}>{challenge.body}</p>
                    <p className="mt-auto pt-6">
                      <span className="inline bg-[linear-gradient(transparent_55%,rgba(245,196,0,0.55)_55%)] text-[17px] font-bold">{challenge.question}</span>
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className={cn("mt-4 text-[13px]", MUTED)}>{method.challenges.note}</p>
        </Section>

        {/* ── Section 4: simulation-based learning and assessment ──────── */}
        <Section id={simulation.id} labelledBy={title(simulation.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <div className={cn("grid gap-8 overflow-hidden rounded-2xl border bg-white p-6 md:grid-cols-12 md:items-center md:gap-10 md:p-10", HAIRLINE)}>
              <div className="md:col-span-6">
                <p className="font-mono text-[12px] tracking-[0.16em] text-[#5C5C57] uppercase">{simulation.eyebrow}</p>
                <h2 id={title(simulation.id)} className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.08] font-bold tracking-[-0.035em]">
                  {simulation.title}
                </h2>
                <p className={cn("mt-4 text-[16px] leading-relaxed md:text-[17px]", MUTED)}>{simulation.body}</p>
                <p className="mt-3 text-[16px] leading-relaxed font-medium text-[#111111] md:text-[17px]">{simulation.assessment}</p>
                <ul className="mt-5 grid gap-3">
                  {simulation.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[16px] leading-snug">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ember-500">
                        <Icon name="yes" className="size-3.5" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="md:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[#111111] bg-[#0A0A0A] shadow-[0_24px_48px_-28px_rgba(17,17,17,0.55)]">
                  <Image
                    src={simulation.image.src}
                    width={simulation.image.width}
                    height={simulation.image.height}
                    alt={simulation.image.alt}
                    sizes="(min-width: 1200px) 540px, (min-width: 768px) 45vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className={cn("mt-3 text-[14px] leading-snug", MUTED)}>{simulation.caption}</figcaption>
              </figure>
            </div>
          </Reveal>
        </Section>

        {/* ── Who it's for ─────────────────────────────────────────────── */}
        <Section id={fit.id} labelledBy={title(fit.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <Headline id={title(fit.id)} parts={fit.h2} className="max-w-3xl" />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <div className="h-full rounded-2xl border border-[#111111] bg-white p-6 md:p-8">
                <h3 className="text-[20px] font-bold tracking-[-0.02em]">{fit.yesTitle}</h3>
                <ul className="mt-5 grid gap-4">
                  {fit.yes.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-snug">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ember-500">
                        <Icon name="yes" className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal className="md:col-span-5" delay={100}>
              <div className={cn("h-full rounded-2xl border bg-transparent p-6 md:p-8", HAIRLINE)}>
                <h3 className={cn("text-[20px] font-bold tracking-[-0.02em]", MUTED)}>{fit.noTitle}</h3>
                <ul className="mt-5 grid gap-4">
                  {fit.no.map((item) => (
                    <li key={item} className={cn("flex gap-3 text-[17px] leading-snug", MUTED)}>
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-[#C9C6BD]">
                        <Icon name="no" className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[19px] font-semibold tracking-[-0.015em]">{fit.line}</p>
              <CTAButton label={fit.cta} location={fit.id} />
            </div>
          </Reveal>
        </Section>

        {/* ── 4.5 Curriculum ───────────────────────────────────────────── */}
        <Section id={curriculum.id} labelledBy={title(curriculum.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <Headline id={title(curriculum.id)} parts={curriculum.h2} className="max-w-3xl" />
          </Reveal>
          {/* A vertical timeline on phones; a 3 × 2 grid from tablet up. */}
          <ol className="relative mt-10 grid gap-4 border-l border-[#E6E4DD] pl-5 md:grid-cols-2 md:border-l-0 md:pl-0 lg:grid-cols-3">
            {curriculum.weeks.map((week, index) => (
              <li key={week.week} className="relative">
                <span aria-hidden className="absolute top-8 -left-[25px] size-2.5 rounded-full bg-[#111111] md:hidden" />
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <WeekCard week={week.week} weekLabel={curriculum.weekLabel} title={week.title} outcome={week.outcome} />
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── 4.7 Pathway ──────────────────────────────────────────────── */}
        <Section id={pathway.id} labelledBy={title(pathway.id)} className={cn("border-t", HAIRLINE)}>
          <Reveal>
            <Headline id={title(pathway.id)} parts={pathway.h2} />
          </Reveal>
          <div className="relative mt-12">
          {/* The connecting line: down the side on phones, across the top from tablet up. */}
          <span aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-[#111111] md:top-6 md:right-[calc(33.333%_-_2.8rem)] md:bottom-auto md:left-6 md:h-px md:w-auto" />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {pathway.steps.map((step, index) => (
              <li key={step.number}>
                {/* The reveal animation leaves a transform on its wrapper, which makes it the
                    positioning box for the number. So the wrapper itself carries the padding. */}
                <Reveal delay={index * 100} className="relative pl-16 md:pl-0">
                  <div className="absolute top-0 left-0 md:static">
                    <span className="inline-grid size-12 place-items-center rounded-full bg-ember-500 font-mono text-[15px] font-semibold text-[#111111] ring-8 ring-[#FAFAF7]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-[22px] leading-tight font-bold tracking-[-0.02em] md:mt-5">{step.title}</h3>
                  <p className={cn("mt-2 max-w-[22rem] text-[16px] leading-relaxed", MUTED)}>{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          </div>
          <Reveal>
            <p className="mt-14 max-w-4xl text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.2] font-bold tracking-[-0.035em]">{pathway.line}</p>
            <p className={cn("mt-4 text-[14px]", MUTED)}>{pathway.smallPrint}</p>
          </Reveal>
        </Section>

        {/* ── 4.9 Fee (the one dark section) ───────────────────────────── */}
        <Section id={fee.id} labelledBy={title(fee.id)} dark>
          <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
            <Reveal className="md:col-span-6">
              <Headline id={title(fee.id)} parts={fee.h2} dark />
              <p className="mt-6 text-[19px] font-semibold text-white/90">{fee.line}</p>
            </Reveal>
            <Reveal className="md:col-span-6" delay={100}>
              <div className="rounded-[24px] border border-white/15 bg-white/[0.04] p-6 md:p-8">
                <dl>
                  {fee.rows.map((row, index) => (
                    <div key={row.label} className={cn("flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4", index > 0 && "border-t border-white/10")}>
                      <dt className="text-[16px] text-white/80">{row.label}</dt>
                      <dd className={cn("font-bold tracking-[-0.04em] tabular-nums", index === 0 ? "text-[44px] text-ember-500 md:text-[52px]" : "text-[36px] text-white md:text-[44px]")}>
                        {row.amount}
                      </dd>
                    </div>
                  ))}
                  <div className="mt-2 flex items-baseline justify-between border-t border-white/30 pt-4">
                    <dt className="text-[15px] text-white/70">{fee.totalLabel}</dt>
                    <dd className="text-[20px] font-semibold text-white/85 tabular-nums">{fee.total}</dd>
                  </div>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-ember-500/60 bg-ember-500/10 p-4">
                    <Icon name="assured" className="mt-0.5 size-5 shrink-0 text-ember-500" />
                    <div>
                      <dt className="text-[13px] font-semibold tracking-[0.08em] text-ember-500 uppercase">{fee.included.label}</dt>
                      <dd className="mt-1 text-[16px] leading-snug font-semibold text-white">{fee.included.value}</dd>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start gap-3 rounded-2xl bg-ember-500 p-4 text-[#111111]">
                    <Icon name="scholarship" className="mt-0.5 size-5 shrink-0" />
                    <div>
                      <dt className="text-[13px] font-bold tracking-[0.08em] uppercase">{fee.scholarship.label}</dt>
                      <dd className="mt-1 text-[16px] leading-snug font-semibold">{fee.scholarship.value}</dd>
                    </div>
                  </div>
                </dl>
                <CTAButton label={fee.cta} location={fee.id} variant="onDark" className="mt-7 w-full" />
                <p className="mt-4 text-[13px] leading-snug text-white/65">{fee.smallPrint}</p>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ── 4.10 Admissions ──────────────────────────────────────────── */}
        <Section id={admissions.id} labelledBy={title(admissions.id)}>
          <Reveal>
            <Headline id={title(admissions.id)} parts={admissions.h2} className="max-w-3xl" />
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {admissions.steps.map((step, index) => (
              <li key={step.number}>
                <Reveal delay={index * 90}>
                  <Step number={step.number} title={step.title} body={step.body} />
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <div className="mt-10">
              <CTAButton label={admissions.cta} location={admissions.id} />
            </div>
          </Reveal>
        </Section>

        {/* ── 4.11 FAQ ─────────────────────────────────────────────────── */}
        <Section id={faq.id} labelledBy={title(faq.id)} className={cn("border-t", HAIRLINE)}>
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <Headline id={title(faq.id)} parts={faq.h2} />
            </Reveal>
            <div className="md:col-span-8">
              <Faq items={faq.items} />
            </div>
          </div>
        </Section>

        {/* ── 4.12 Final CTA ───────────────────────────────────────────── */}
        <Section id={final.id} labelledBy={title(final.id)} className={cn("border-t text-center", HAIRLINE)}>
          <Reveal>
            <Headline id={title(final.id)} parts={final.h2} className="mx-auto max-w-4xl" />
            <p className={cn("mt-6 text-[18px] font-medium", MUTED)}>{final.sub}</p>
            <CTAButton label={final.cta} location={final.id} className="mt-8 w-full sm:w-auto" />
            <p className={cn("mt-4 text-[14px]", MUTED)}>{final.microcopy}</p>
          </Reveal>
        </Section>
      </main>

      {/* ── 4.13 Footer ────────────────────────────────────────────────── */}
      <footer className={cn("border-t pt-12 pb-28 md:pb-12", HAIRLINE)}>
        <div className={cn(CONTAINER, "grid gap-6 md:grid-cols-12")}>
          <div className="md:col-span-5">
            <p className="text-[20px] font-bold tracking-[-0.02em]">{footer.name}</p>
            <p className={cn("mt-1 text-[15px]", MUTED)}>{footer.tagline}</p>
          </div>
          <div className="md:col-span-7">
            <p className="text-[13px] leading-relaxed text-[#6E6E68]">{footer.disclaimer}</p>
            <p className="mt-3 text-[13px] text-[#6E6E68]">{footer.copyright}</p>
          </div>
        </div>
      </footer>

      <StickyMobileCTA heroId={hero.id} />
    </div>
  );
}
