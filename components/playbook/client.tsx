"use client";

import * as React from "react";

import { Marquee } from "@/components/motion/marquee";
import { PLAYBOOK, enrollUrl } from "@/lib/constants/playbook";
import { inr } from "@/lib/constants/offer";
import { cn } from "@/lib/utils";

const OFFER = PLAYBOOK.offer;
const OFFER_END = OFFER ? Date.parse(OFFER.endsAt) : 0;

/* ─── Time ──────────────────────────────────────────────────────────────── */

/** The current time, ticking once a second. Null until mounted, so the server and first paint agree. */
function useNow(): number | null {
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

/**
 * Whether the offer still runs. Assumed true before mount (the page is built
 * while it runs), then checked against the clock so it switches itself off.
 */
function useOfferLive(): boolean {
  const now = useNow();
  if (!OFFER) return false;
  return now === null ? true : now < OFFER_END;
}

/* ─── Tracking ──────────────────────────────────────────────────────────── */

interface TrackingWindow {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}

/**
 * `enroll_click`, as a custom event so it never touches the ad account's
 * standard conversion events (the site sends no InitiateCheckout on purpose).
 */
function trackEnroll(location: string, offer: boolean): void {
  const w = window as unknown as TrackingWindow;
  const params = { location, offer, product: "startup_job_playbook" };
  try {
    if (typeof w.fbq === "function") w.fbq("trackCustom", "enroll_click", params);
    if (typeof w.gtag === "function") w.gtag("event", "enroll_click", params);
    else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: "enroll_click", ...params });
  } catch {
    // Analytics must never break a click.
  }
}

/* ─── Enroll link ───────────────────────────────────────────────────────── */

export function EnrollLink({
  location,
  className,
  children,
  useOffer = false,
}: {
  location: string;
  className?: string;
  children: React.ReactNode;
  /** Send to the offer checkout while the offer runs. */
  useOffer?: boolean;
}) {
  const live = useOfferLive();
  const withOffer = useOffer && live;
  const href = enrollUrl(withOffer);
  const whatsapp = href.startsWith("https://wa.me/");
  return (
    <a
      href={href}
      target={whatsapp ? "_blank" : undefined}
      rel={whatsapp ? "noopener noreferrer" : undefined}
      onClick={() => trackEnroll(location, withOffer)}
      className={className}
    >
      {children}
    </a>
  );
}

/* ─── Stacked sections ──────────────────────────────────────────────────── */

/**
 * The height of the smallest viewport (phone address bar showing), measured
 * once. On phones the bar shows and hides while scrolling, which changes
 * innerHeight mid-scroll; anything positioned from innerHeight then jumps.
 * `100svh` does not move, so positions built on it stay put.
 */
function stableViewportHeight(): number {
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const height = probe.offsetHeight || window.innerHeight;
  probe.remove();
  return height;
}

/**
 * "static" until mounted, then "hidden" if the element starts below the
 * fold, then "shown" once its top comes within reach of the screen.
 *
 * Watched by an IntersectionObserver and, as a backstop, by scroll position:
 * a fast fling or a jump can carry an element from below the screen to above
 * it without it ever intersecting, and it must not be left hidden.
 */
function useArrival(ref: React.RefObject<HTMLElement | null>, skip = false): "static" | "hidden" | "shown" {
  const [state, setState] = React.useState<"static" | "hidden" | "shown">("static");
  React.useEffect(() => {
    const element = ref.current;
    if (!element || skip || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.96) return;
    setState("hidden");
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setState("shown");
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.96) show();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) show();
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, skip]);
  return state;
}

/** Content that fades and lifts in as it arrives. */
export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const state = useArrival(ref);
  return (
    <div
      ref={ref}
      style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        state !== "static" && "transition-[opacity,translate] duration-500 ease-out",
        state === "hidden" && "translate-y-3 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A page section that is pulled up into place as it arrives.
 *
 * Sections stay in normal document flow: nothing is pinned, so there are no
 * layers to stack up or tear on phones. Each section after the hero waits
 * slightly lowered and narrowed, tucked under the rounded edge of the one
 * before, and rises into place the first time its top reaches the screen.
 * It moves by no more than the overlap between sections, so a gap can never
 * open. Sections already on screen at load, and reduced motion, skip it.
 */
export function StackSection({
  id,
  className,
  children,
  labelledBy,
  first = false,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
  /** The hero: already on screen, never animated. */
  first?: boolean;
}) {
  const ref = React.useRef<HTMLElement>(null);
  const state = useArrival(ref, first);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative isolate origin-top",
        state !== "static" && "transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]",
        state === "hidden" && "translate-y-12 scale-x-[0.94]",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * One card in the module stack. It pins near the top so the next card can
 * slide over it, but never lower than the point where its whole body sits
 * above the sticky bar, so a tall card on a short phone still shows every
 * line. Measured against the stable viewport, and only again when the width
 * changes, so the phone's address bar cannot move it mid-scroll.
 */
export function PinCard({ index, className, children }: { index: number; className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLLIElement>(null);
  const [top, setTop] = React.useState<number | null>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const BAR = 104; // the sticky bar and a little air
    let viewport = stableViewportHeight();
    let width = window.innerWidth;
    const measure = () => setTop(Math.min(20 + index * 14, viewport - BAR - element.offsetHeight));
    measure();
    const onResize = () => {
      if (window.innerWidth === width) return; // the address bar, not a real resize
      width = window.innerWidth;
      viewport = stableViewportHeight();
      measure();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index]);

  return (
    <li ref={ref} style={top === null ? undefined : { position: "sticky", top }} className={className}>
      {children}
    </li>
  );
}

/* ─── Top banner ────────────────────────────────────────────────────────── */

export function OfferBanner() {
  const live = useOfferLive();
  if (!OFFER || !live) return null;
  const { prefix, mid, suffix } = PLAYBOOK.banner;
  const item = (
    <span className="flex items-center gap-3 px-5 text-[13px] font-semibold tracking-wide whitespace-nowrap text-white/85">
      {prefix} <span className="font-mono text-[#FFC21A]">{OFFER.code}</span> {mid}{" "}
      <span className="text-[#FFC21A]">{OFFER.percent}%</span> {suffix}
      <span aria-hidden className="text-[#FFC21A]">✦</span>
    </span>
  );
  return (
    <EnrollLink location="top-banner" useOffer className="relative z-20 block border-b border-white/10 bg-black py-2.5">
      <span className="sr-only">
        {prefix} {OFFER.code} {mid} {OFFER.percent}% {suffix}. {PLAYBOOK.banner.cta}
      </span>
      <Marquee speed={28} aria-hidden>
        {item}
        {item}
        {item}
        {item}
      </Marquee>
    </EnrollLink>
  );
}

/* ─── Countdown ─────────────────────────────────────────────────────────── */

function Countdown({ now }: { now: number | null }) {
  const left = now === null ? null : Math.max(0, OFFER_END - now);
  const parts =
    left === null
      ? ["--", "--", "--", "--"]
      : [
          Math.floor(left / 86_400_000),
          Math.floor(left / 3_600_000) % 24,
          Math.floor(left / 60_000) % 60,
          Math.floor(left / 1000) % 60,
        ].map((n) => String(n).padStart(2, "0"));
  return (
    <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
      {parts.map((value, i) => (
        <div key={PLAYBOOK.popup.units[i]} className="rounded-xl bg-[#0B0B09] py-2.5 text-center text-white">
          <span className="block font-mono text-[24px] leading-none font-semibold tabular-nums">{value}</span>
          <span className="mt-1 block text-[11px] text-white/70">{PLAYBOOK.popup.units[i]}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Discount pop-up ───────────────────────────────────────────────────── */

const SEEN_KEY = "pb.offer.seen";

export function DiscountPopup() {
  const now = useNow();
  const live = useOfferLive();
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const titleId = React.useId();

  // Once per browser session: after 9 seconds, or once the visitor is a screen and a half in.
  React.useEffect(() => {
    if (!OFFER || Date.now() >= OFFER_END) return;
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Storage blocked: still show it, just once per page load.
    }
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setOpen(true);
      try {
        window.sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      cleanup();
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.5) show();
    };
    const timer = window.setTimeout(show, 9000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, []);

  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!OFFER || !open || !live) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(OFFER.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked: the code is on screen to type. */
    }
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="presentation">
      <button
        type="button"
        aria-label={PLAYBOOK.popup.close}
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className="pb-fade-in absolute inset-0 bg-black/65 backdrop-blur-[3px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="pb-pop-in relative w-full max-w-[24rem] rounded-[28px] border-2 border-[#0B0B09] bg-[#FAF5EA] p-5 pt-6 text-center text-[#0B0B09] shadow-[8px_8px_0_#0B0B09] sm:p-7"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label={PLAYBOOK.popup.close}
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full text-[22px] leading-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-[#0B0B09] focus-visible:outline-none"
        >
          ×
        </button>
        <span className="inline-block rounded-full border-2 border-[#0B0B09] bg-[#FFC21A] px-3.5 py-1 text-[13px] font-bold">
          {OFFER.badge}
        </span>
        <h2 id={titleId} className="mt-4 text-[34px] leading-[1.02] font-black tracking-[-0.035em]">
          {PLAYBOOK.popup.h2a}
          <br />
          {PLAYBOOK.popup.h2b} <span className="pb-serif font-normal italic">{OFFER.percent}% off</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[19rem] text-[15px] leading-snug text-[#4A4436]">{PLAYBOOK.popup.sub}</p>
        <p className="mt-3 flex items-baseline justify-center gap-2">
          <span className="text-[30px] font-black tracking-tight">{inr(OFFER.price)}</span>
          <s className="text-[17px] text-[#6B6352]">{inr(PLAYBOOK.price)}</s>
        </p>
        <div className="mt-4 flex items-center justify-between rounded-2xl border-2 border-dashed border-[#0B0B09] bg-white px-4 py-3">
          <span className="font-mono text-[20px] font-bold tracking-[0.14em]">{OFFER.code}</span>
          <button
            type="button"
            onClick={copy}
            className="rounded-full px-2 py-1 text-[14px] font-bold text-[#0B0B09] underline decoration-[#FFC21A] decoration-[3px] underline-offset-4"
          >
            {copied ? PLAYBOOK.popup.copied : PLAYBOOK.popup.copy}
          </button>
        </div>
        <p className="mt-2 text-[13px] text-[#4A4436]">{PLAYBOOK.popup.applied}</p>
        <div className="mt-4">
          <Countdown now={now} />
        </div>
        <EnrollLink
          location="popup"
          useOffer
          className="mt-4 flex h-14 w-full items-center justify-center rounded-2xl border-2 border-[#0B0B09] bg-[#FFC21A] text-[17px] font-extrabold shadow-[0_4px_0_#0B0B09] transition-transform active:translate-y-[3px] active:shadow-[0_1px_0_#0B0B09]"
        >
          {PLAYBOOK.popup.cta} {OFFER.percent}% off →
        </EnrollLink>
      </div>
    </div>
  );
}

/* ─── Sticky bottom bar ─────────────────────────────────────────────────── */

export function StickyBar({ heroId }: { heroId: string }) {
  const live = useOfferLive();
  const [shown, setShown] = React.useState(false);

  // By scroll distance, not by watching the hero: the hero is sticky, so it never leaves the viewport.
  React.useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const onScroll = () => setShown(window.scrollY > Math.max(320, hero.offsetHeight - window.innerHeight));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [heroId]);

  const offer = OFFER && live ? OFFER : null;

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
        shown ? "translate-y-0" : "translate-y-[120%]",
      )}
    >
      <div className="mx-auto flex max-w-[40rem] items-center justify-between gap-3 rounded-[22px] border border-white/10 bg-[#0B0B09]/92 py-2.5 pr-2.5 pl-4 text-white shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <div className="min-w-0 leading-tight">
          {offer ? (
            <>
              <p className="flex items-baseline gap-2">
                <span className="text-[20px] font-black tracking-tight">{inr(offer.price)}</span>
                <s className="text-[13px] text-white/60">{inr(PLAYBOOK.price)}</s>
              </p>
              <p className="truncate text-[12px] text-white/70">
                {PLAYBOOK.bar.offerLabel} <span className="font-mono font-semibold text-[#FFC21A]">{offer.code}</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-[20px] font-black tracking-tight">{inr(PLAYBOOK.price)}</p>
              <p className="text-[12px] text-white/70">{PLAYBOOK.hero.priceNote}</p>
            </>
          )}
        </div>
        <EnrollLink
          location="sticky-bar"
          useOffer
          className="flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-[#FFC21A] px-6 text-[16px] font-extrabold text-[#0B0B09] transition-transform active:scale-[0.97]"
        >
          {PLAYBOOK.bar.cta}
          <span aria-hidden>→</span>
        </EnrollLink>
      </div>
    </div>
  );
}

/* ─── Offer strip on the price card ─────────────────────────────────────── */

export function OfferStrip() {
  const live = useOfferLive();
  if (!OFFER || !live) return null;
  return (
    <p className="mt-4 rounded-xl border-2 border-dashed border-[#0B0B09] bg-white px-3 py-2 text-center text-[14px] font-semibold">
      {PLAYBOOK.banner.prefix} <span className="font-mono font-bold tracking-wider">{OFFER.code}</span> ·{" "}
      {inr(OFFER.price)} <s className="font-normal text-[#6B6352]">{inr(PLAYBOOK.price)}</s>
    </p>
  );
}

/* ─── Counter ───────────────────────────────────────────────────────────── */

/**
 * A number that counts up, in Indian grouping (1,832). Rendered final on the
 * server, so it reads right without JavaScript; only a counter still below
 * the fold is reset to zero and counted up when it scrolls in.
 */
export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [value, setValue] = React.useState(to);

  React.useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    setValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          setValue(Math.round(to * (1 - Math.pow(1 - t, 4))));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-IN")}
    </span>
  );
}

/* ─── Course intro video ────────────────────────────────────────────────── */

export function WatchIntro({ className, label }: { className?: string; label: string }) {
  const [open, setOpen] = React.useState(false);
  const id = PLAYBOOK.introVideoId;
  if (!id) return null;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white text-[12px] text-[#0B0B09]">
          ▶
        </span>
        {label}
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label={label}>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close video" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-[24px] text-white">
            ×
          </button>
          <iframe
            title={label}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full max-w-3xl rounded-2xl"
          />
        </div>
      )}
    </>
  );
}

/* ─── Curriculum PDF ────────────────────────────────────────────────────── */

function trackCustom(event: string, params: Record<string, unknown>): void {
  const w = window as unknown as TrackingWindow;
  try {
    if (typeof w.fbq === "function") w.fbq("trackCustom", event, params);
    if (typeof w.gtag === "function") w.gtag("event", event, params);
    else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params });
  } catch {
    // Analytics must never break a click.
  }
}

export function CurriculumLink({ location, className }: { location: string; className?: string }) {
  return (
    <a
      href={PLAYBOOK.curriculumPdf}
      target="_blank"
      rel="noopener"
      onClick={() => trackCustom("curriculum_download", { location, product: "startup_job_playbook" })}
      className={className}
    >
      <svg viewBox="0 0 20 20" aria-hidden className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16h12" />
      </svg>
      {PLAYBOOK.curriculumLabel}
    </a>
  );
}

/* ─── Job-search doctor ─────────────────────────────────────────────────── */

export function JobDoctor() {
  const d = PLAYBOOK.doctor;
  const [picked, setPicked] = React.useState<string | null>(null);
  const item = d.items.find((entry) => entry.id === picked) ?? null;
  const reportRef = React.useRef<HTMLDivElement>(null);

  const pick = (id: string) => {
    setPicked(id);
    // On phones the report sits below the list: bring it up so the answer is seen.
    const report = reportRef.current;
    if (report && report.getBoundingClientRect().top > window.innerHeight * 0.55) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: report.getBoundingClientRect().top + window.scrollY - 16, behavior: smooth ? "smooth" : "auto" });
    }
    trackCustom("doctor_pick", { problem: id, product: "startup_job_playbook" });
  };

  return (
    <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-8">
      <div className="grid gap-2.5" role="group" aria-label={d.sub}>
        {d.items.map((entry) => {
          const on = entry.id === picked;
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={on}
              onClick={() => pick(entry.id)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-[18px] border-2 border-[#0B0B09] px-4 py-3.5 text-left text-[16px] leading-snug font-bold transition-[transform,background-color,box-shadow] duration-200 active:translate-y-[2px]",
                on ? "bg-[#0B0B09] text-[#FFC21A] shadow-none" : "bg-[#FAF5EA] text-[#0B0B09] shadow-[0_4px_0_#0B0B09]",
              )}
            >
              {entry.label}
              <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full text-[15px]", on ? "bg-[#FFC21A] text-[#0B0B09]" : "bg-[#0B0B09] text-[#FFC21A]")}>
                {on ? "✓" : "+"}
              </span>
            </button>
          );
        })}
      </div>

      <div
        ref={reportRef}
        role="status"
        aria-live="polite"
        className="min-h-[17rem] rounded-[26px] border-2 border-[#0B0B09] bg-[#0B0B09] p-5 text-white shadow-[6px_6px_0_rgba(11,11,9,0.25)] md:sticky md:top-6 md:p-7"
      >
        {item ? (
          <div key={item.id} className="pb-fade-in">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FFC21A] uppercase">{d.reportLabel}</p>
            <p className="mt-2 text-[15px] text-white/60">“{item.label}”</p>
            <p className="mt-3 text-[18px] leading-snug font-semibold">{item.diagnosis}</p>
            <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">{d.fixLabel}</p>
            <ul className="mt-2 grid gap-2">
              {item.modules.map((n) => {
                const mod = PLAYBOOK.modules.items[n - 1]!;
                return (
                  <li key={n} className="rounded-2xl bg-[#FFC21A] px-4 py-3 text-[#0B0B09]">
                    <span className="font-mono text-[11px] font-bold tracking-[0.14em]">MODULE {String(n).padStart(2, "0")}</span>
                    <span className="block text-[17px] leading-tight font-black tracking-[-0.02em]">{mod.title}</span>
                    <span className="mt-1 block text-[14px] leading-snug">
                      <b>{PLAYBOOK.modules.outcomeLabel}:</b> {mod.outcome}
                    </span>
                  </li>
                );
              })}
            </ul>
            <EnrollLink
              location={`doctor-${item.id}`}
              useOffer
              className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#FFC21A] text-[16px] font-extrabold text-[#0B0B09] transition-transform active:translate-y-[2px]"
            >
              {d.cta} — {inr(PLAYBOOK.price)} <span aria-hidden>→</span>
            </EnrollLink>
            {"bundle" in item && item.bundle ? (
              <BundleGate>
                <a href={`#${PLAYBOOK.bundle.id}`} className="mt-3 block text-center text-[14px] font-semibold text-white/80 underline decoration-[#FFC21A] decoration-2 underline-offset-4">
                  {PLAYBOOK.bundle.doctorNudge} ↓
                </a>
              </BundleGate>
            ) : null}
          </div>
        ) : (
          <div className="grid h-full min-h-[14rem] place-items-center text-center">
            <p className="max-w-[16rem] text-[17px] leading-snug text-white/70">
              <span aria-hidden className="mb-3 block text-[34px]">☝</span>
              {d.prompt}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Bundle ────────────────────────────────────────────────────────────── */

const BUNDLE_CLOSES = Date.parse(PLAYBOOK.bundle.closesAt);

/** Renders its children until the sprint's enrolment closes (checked in the browser). */
export function BundleGate({ children }: { children: React.ReactNode }) {
  const now = useNow();
  if (now !== null && now >= BUNDLE_CLOSES) return null;
  return <>{children}</>;
}

export function BundleLink({ location, className, children }: { location: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={PLAYBOOK.bundle.paymentUrl}
      onClick={() => trackCustom("enroll_click", { location, offer: false, product: "playbook_pow_bundle" })}
      className={className}
    >
      {children}
    </a>
  );
}

export function BrochureLink({ location, className }: { location: string; className?: string }) {
  return (
    <a
      href={PLAYBOOK.bundle.brochurePdf}
      target="_blank"
      rel="noopener"
      onClick={() => trackCustom("brochure_download", { location, product: "building_proof_of_work" })}
      className={className}
    >
      <svg viewBox="0 0 20 20" aria-hidden className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16h12" />
      </svg>
      {PLAYBOOK.bundle.brochureLabel}
    </a>
  );
}
