import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export interface HeroStat {
  value: string;
  label: string;
}

interface PageHeroProps {
  eyebrow: string;
  /** Headline. Wrap the emphasized phrase in <em> to render it in the light brand accent. */
  headline: ReactNode;
  lead: string;
  stats: HeroStat[];
  primaryHref: string;
  primaryLabel: string;
  /** Caption for the glass label card in the lower right. */
  cardTitle: string;
  cardSubtitle: string;
}

/**
 * Full-screen brand hero for the best-seller landing pages. A botanical photo
 * covers the whole hero area, with copy on the left and a live-price card on the right.
 */
export function PageHero({
  eyebrow,
  headline,
  lead,
  stats,
  primaryHref,
  primaryLabel,
  cardTitle,
  cardSubtitle,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-97px)] items-center overflow-hidden bg-[#0b1a13] text-white">
      <img
        src="/images/capsules-botanical.jpg"
        alt="Supplements on natural stone surrounded by sunlit botanical leaves"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1a13]/85 via-[#0b1a13]/50 to-[#0b1a13]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#0b1a13]/75 to-transparent"
        aria-hidden="true"
      />

      <div className="editorial-container relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-brand-200" />
              {eyebrow}
            </div>

            <h1 className="mt-5 font-serif text-[length:var(--text-fluid-h1)] leading-[1.06] font-bold tracking-[-0.025em] text-white [&_em]:font-semibold [&_em]:text-brand-200 [&_em]:italic">
              {headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{lead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={primaryHref}
                className="btn-kinetic inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm hover:bg-brand-50"
              >
                {primaryLabel}
                <ArrowRight className="size-4" />
              </a>
              <a
                href="/guides"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Read the label guides
              </a>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 backdrop-blur-sm"
                >
                  <dd className="font-serif text-2xl font-bold text-white num">{s.value}</dd>
                  <dt className="mt-0.5 text-xs text-white/75">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="glass-panel flex items-center gap-3 rounded-2xl border border-white/80 p-4 text-neutral-900 shadow-2xl">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-brand-600" />
                  </span>
                  <span className="truncate text-sm font-bold text-neutral-900">{cardTitle}</span>
                </div>
                <div className="mt-0.5 truncate text-xs text-neutral-600">{cardSubtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
