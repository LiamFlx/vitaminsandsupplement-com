import { MagneticAnchor } from "@/components/editorial/magnetic-anchor";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Atom, FlaskConical, ShieldCheck } from "lucide-react";

/*
 * Hero built on the botanical amber display photo. The bottle sits on the
 * right of the image and the left side is open, so the copy sits there.
 *
 * - Below lg: the photo is a band above the copy, so the bottle is never covered.
 * - lg and up: the photo fills the section as a full-bleed background, and a
 *   light fade on the left keeps the headline readable over the image.
 */

const CARDS = [
  {
    title: "Chemical form",
    body: "Look for the form named on the label, such as bisglycinate or citrate.",
    Icon: Atom,
  },
  {
    title: "True elemental dose",
    body: "Check the elemental amount per serving, not the weight of the compound.",
    Icon: FlaskConical,
  },
  {
    title: "Third-party tested",
    body: "Independent labs verify what’s inside. No conflicts. No shortcuts.",
    Icon: ShieldCheck,
  },
] as const;

function HeroPhoto() {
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
      className="size-full object-cover object-[72%_50%] select-none"
    />
  );
}

export function HomeHero() {
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-[#f4f7ef] lg:block lg:min-h-[640px] xl:min-h-[720px]">
      {/* Photo: a band above the copy below lg, a full-bleed background from lg up */}
      <div className="relative h-[min(100vw,540px)] min-h-[300px] w-full sm:h-[min(80vw,520px)] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0">
        <HeroPhoto />
      </div>

      {/* Left-side fade so the headline stays readable over the photo (lg and up only) */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#f4f7ef_0%,rgba(244,247,239,0.94)_40%,rgba(244,247,239,0)_62%)] lg:block"
        aria-hidden="true"
      />

      <div className="editorial-container relative flex flex-col justify-center py-12 sm:py-16 lg:min-h-[640px] lg:py-20 xl:min-h-[720px]">
        <div className="max-w-[40rem] lg:max-w-[28rem] xl:max-w-[40rem]">
          <span className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6d3c9] bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#2e4b38] uppercase shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-[#5b7659]" aria-hidden="true" />
            Independent label guidance
          </span>

          <h1 className="animate-fade-up font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-normal tracking-[-0.02em] text-balance text-[#1d2a21]">
            Know what’s inside
            <br />
            the bottle.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-[46ch] text-lg leading-relaxed text-[#2f3d33]"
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
              href="#facts-explorer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#2e4b38] px-7 text-base font-medium text-white shadow-lg shadow-[#2e4b38]/20 hover:bg-[#223a2b] sm:w-auto"
            >
              Explore Labels
              <ArrowRight className="size-5" aria-hidden="true" />
            </MagneticAnchor>
            <Link
              to="/about"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-[#d6d3c9] bg-white/90 px-7 text-base font-medium text-[#1d2a21] shadow-sm backdrop-blur transition hover:bg-white sm:w-auto"
            >
              <ShieldCheck className="size-5 text-[#2e4b38]" aria-hidden="true" strokeWidth={1.6} />
              What We Stand For
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid max-w-[40rem] gap-3 sm:grid-cols-3 lg:mt-12 lg:max-w-[28rem] lg:grid-cols-1 xl:max-w-[42rem] xl:grid-cols-3">
          {CARDS.map(({ title, body, Icon }) => (
            <li
              key={title}
              className="flex items-start gap-3 rounded-2xl bg-white/85 p-4 shadow-[0_10px_24px_-14px_rgba(40,45,35,0.28)] backdrop-blur"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#d6dfcf] text-[#5b7659]">
                <Icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wide text-[#1d2a21] uppercase">{title}</p>
                <p className="mt-1 text-xs leading-snug text-[#4f5b52]">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
