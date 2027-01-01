import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MagneticAnchor } from "@/components/editorial/magnetic-anchor";
import { Link } from "@tanstack/react-router";
import { GUIDE_INDEX } from "@/lib/editorial/guide-index";
import { ArrowRight, Atom, FlaskConical, ShieldCheck } from "lucide-react";

/*
 * Hero built on the botanical amber display photo.
 *
 * - Below lg: the photo is a band above the copy, and the insight cards sit below the CTAs.
 * - lg to xl: the photo is a full-bleed background behind the copy.
 * - xl and up: the photo box keeps the photo's own 16:9 ratio and is anchored to the
 *   right. Text is placed on the bottle label and the insight cards sit around the bottle
 *   with leader lines, all in percentages of the photo, so they line up at every size.
 */

/** Photo coordinates (percent of the photo box) for the blank label and the bottle body. */
const LABEL = { left: 58.9, top: 43.6, width: 20.2, height: 33.4 };
const BODY_EDGE_X = 80.4;

const CARDS = [
  {
    title: "Chemical form",
    body: "Look for the form named on the label, such as bisglycinate or citrate.",
    shortBody: "Check the form named on the label.",
    Icon: Atom,
    /** Vertical centre of the callout, and where its leader meets the bottle (percent of photo height). */
    y: 44,
  },
  {
    title: "True elemental dose",
    body: "Check the elemental amount per serving, not the weight of the compound.",
    shortBody: "Read the elemental amount per serving.",
    Icon: FlaskConical,
    y: 58,
  },
  {
    title: "Third-party tested",
    body: "Independent labs verify what’s inside. No conflicts. No shortcuts.",
    shortBody: "Independent labs verify the contents.",
    Icon: ShieldCheck,
    y: 72,
  },
] as const;

/* Callouts end at 97.5% so they never touch the viewport edge. */
const CALLOUT_X = 82.5;
const CALLOUT_W = 15;
const CALLOUT_H = 12.5;

function HeroPhoto({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/hero-amber-display.jpg"
      srcSet="/images/hero-amber-display-1024.jpg 1024w, /images/hero-amber-display.jpg 1672w"
      sizes="100vw"
      width={1672}
      height={941}
      alt=""
      aria-hidden="true"
      draggable={false}
      fetchPriority="high"
      decoding="async"
      className={`size-full select-none ${className}`}
    />
  );
}

/** Text written on the bottle's blank label. Sizes are container units, so the text scales with the photo. */
function LabelText() {
  return (
    <div
      className="animate-fade-up absolute flex flex-col items-center justify-center text-center text-sage-900"
      style={{
        left: `${LABEL.left}%`,
        top: `${LABEL.top}%`,
        width: `${LABEL.width}%`,
        height: `${LABEL.height}%`,
        animationDelay: "160ms",
      }}
    >
      <p
        className="font-semibold tracking-[0.24em] text-sage-500 uppercase"
        style={{ fontSize: "0.85cqw" }}
      >
        Label check
      </p>
      <p
        className="mt-[0.8cqw] font-serif leading-[1.02] tracking-[-0.01em]"
        style={{ fontSize: "3cqw" }}
      >
        Read the
        <br />
        label.
      </p>
      <span className="mt-[1cqw] block h-px w-[4cqw] bg-sage-300" aria-hidden="true" />
      <ul
        className="mt-[1cqw] space-y-[0.5cqw] font-medium text-sage-600"
        style={{ fontSize: "1cqw" }}
      >
        {["Chemical form", "Elemental dose", "Independent test"].map((item) => (
          <li key={item} className="flex items-center justify-center gap-[0.6cqw]">
            <span
              className="flex size-[1.3cqw] items-center justify-center rounded-full bg-sage-500 text-white"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 12 12"
                className="size-[0.75cqw]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2.5 6.2 5 8.5 9.5 3.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Leader lines from each callout to the bottle, drawn in photo coordinates (1672 × 941). */
function Leaders() {
  return (
    <svg
      viewBox="0 0 1672 941"
      className="pointer-events-none absolute inset-0 size-full"
      aria-hidden="true"
    >
      {CARDS.map(({ y }) => {
        const yy = (y / 100) * 941;
        const x1 = (CALLOUT_X / 100) * 1672;
        const x2 = (BODY_EDGE_X / 100) * 1672;
        return (
          <g key={y} stroke="var(--color-sage-500)" strokeWidth="2.5" fill="none">
            <line x1={x1} y1={yy} x2={x2} y2={yy} strokeLinecap="round" />
            <circle cx={x2} cy={yy} r="7" fill="var(--color-sage-500)" stroke="var(--color-sage-50)" strokeWidth="3" />
          </g>
        );
      })}
    </svg>
  );
}

function Callout({ title, shortBody, Icon, y }: (typeof CARDS)[number]) {
  return (
    <div
      className="animate-fade-up absolute flex items-center rounded-2xl bg-white/90 shadow-[0_14px_34px_-16px_rgba(40,45,35,0.28)] backdrop-blur"
      style={{
        left: `${CALLOUT_X}%`,
        top: `${y - CALLOUT_H / 2}%`,
        width: `${CALLOUT_W}%`,
        height: `${CALLOUT_H}%`,
        gap: "0.8cqw",
        paddingLeft: "1cqw",
        paddingRight: "0.6cqw",
        animationDelay: "240ms",
      }}
    >
      <span
        className="flex shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-500"
        style={{ width: "3cqw", height: "3cqw" }}
      >
        <Icon
          style={{ width: "1.35cqw", height: "1.35cqw" }}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </span>
      <div>
        <p
          className="font-semibold tracking-[0.02em] text-sage-900 uppercase"
          style={{ fontSize: "0.95cqw" }}
        >
          {title}
        </p>
        <p className="mt-[0.4cqw] leading-snug text-sage-muted" style={{ fontSize: "0.9cqw" }}>
          {shortBody}
        </p>
      </div>
    </div>
  );
}

function InfoCard({ title, body, Icon }: (typeof CARDS)[number]) {
  return (
    <li className="flex items-start gap-3 rounded-2xl bg-white/85 p-4 shadow-[0_10px_24px_-14px_rgba(40,45,35,0.28)] backdrop-blur">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-500">
        <Icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
      </span>
      <div>
        <p className="text-sm font-semibold tracking-wide text-sage-900 uppercase">{title}</p>
        <p className="mt-1 text-xs leading-snug text-sage-muted">{body}</p>
      </div>
    </li>
  );
}

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  return (
    <section
      ref={heroRef}
      className="relative isolate flex flex-col overflow-hidden bg-sage-50 lg:block lg:min-h-[640px] xl:min-h-[680px]"
    >
      {/* Photo band below lg. The photo box keeps the photo's ratio and is cropped like
          object-cover at 72% 50%, so the label text lands on the bottle here too instead of
          leaving the label blank. */}
      <div
        className="relative h-[min(78vw,440px)] min-h-[260px] w-full overflow-hidden [container-type:size] sm:h-[min(64vw,480px)] lg:hidden"
        aria-hidden="true"
      >
        <div
          className="@container absolute aspect-[1672/941] [--w:max(100cqw,calc(100cqh*1672/941))]"
          style={{
            width: "var(--w)",
            left: "calc((100cqw - var(--w)) * 0.72)",
            top: "calc((100cqh - var(--w) * 941 / 1672) * 0.5)",
          }}
        >
          <HeroPhoto />
          <LabelText />
        </div>
      </div>

      {/* xl and up: the photo at its own ratio, anchored right, with the label text and callouts */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden aspect-[1672/941] h-full overflow-hidden lg:block @container [mask-image:linear-gradient(to_right,transparent,#000_20%)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_20%)]"
        aria-hidden="true"
      >
        <motion.div
          style={{ scale: photoScale }}
          className="pointer-events-auto relative size-full"
        >
          <HeroPhoto />
          <LabelText />
          <Leaders />
          {CARDS.map((card) => (
            <Callout key={card.title} {...card} />
          ))}
        </motion.div>
      </div>

      <div className="editorial-container relative flex flex-col justify-center py-10 sm:py-14 lg:min-h-[640px] lg:py-20 xl:min-h-[680px]">
        <div className="max-w-[40rem] lg:max-w-[28rem] xl:max-w-[40rem]">
          <span className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-sage-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-sage-700 uppercase shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-sage-500" aria-hidden="true" />
            Independent label guidance
          </span>

          <h1 className="animate-fade-up font-serif text-[length:var(--text-fluid-display)] leading-[1.05] font-normal tracking-[-0.02em] text-balance text-sage-900">
            Know what’s inside
            <br />
            the bottle.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-[46ch] text-lg leading-relaxed text-sage-ink"
            style={{ animationDelay: "120ms" }}
          >
            Clear label explanations. Independent quality seals.
            <br />
            No paid rankings.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "200ms" }}
          >
            <MagneticAnchor
              href="#recommendations"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-sage-700 px-7 text-base font-medium text-white shadow-lg shadow-sage-700/20 hover:bg-sage-800 sm:w-auto"
            >
              Compare Verified Bottles
              <ArrowRight className="size-5" aria-hidden="true" />
            </MagneticAnchor>
            <a
              href="#facts-explorer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-sage-line bg-white/90 px-7 text-base font-medium text-sage-900 shadow-sm backdrop-blur transition hover:bg-white sm:w-auto"
            >
              Explore Labels
              <ArrowRight className="size-5 text-sage-700" aria-hidden="true" />
            </a>
            <Link
              to="/guides"
              className="inline-flex min-h-14 items-center justify-center gap-1.5 px-3 text-sm font-semibold text-sage-800 underline-offset-4 hover:underline sm:w-auto"
            >
              Browse {GUIDE_INDEX.length} guides
            </Link>
          </div>
        </div>

        {/* Below xl the insight cards sit under the copy; at xl they are callouts around the bottle */}
        <ul className="mt-10 grid max-w-[40rem] gap-3 sm:grid-cols-3 md:max-w-none lg:hidden">
          {CARDS.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </ul>
      </div>
    </section>
  );
}
