import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export interface HeroStat {
  value: string;
  label: string;
}

interface PageHeroProps {
  eyebrow: string;
  /** Headline. Wrap the emphasized phrase in <em> to render it in the brand accent. */
  headline: ReactNode;
  lead: string;
  stats: HeroStat[];
  primaryHref: string;
  primaryLabel: string;
  /** Caption for the glass label card over the image. */
  cardTitle: string;
  cardSubtitle: string;
}

/**
 * Homepage hero, reused for editorial landing pages: ambient mesh, pill eyebrow,
 * serif headline with an italic accent, metrics row, and a framed botanical image
 * with a glass label card. Keep this in sync with the homepage hero in routes/index.tsx.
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
    <section className="ambient-mesh relative overflow-hidden border-b border-neutral-200/80 bg-[#fafbf9]">
      <div
        className="animate-drift pointer-events-none absolute -top-24 -right-24 size-[520px] rounded-full bg-brand-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-drift pointer-events-none absolute -bottom-24 -left-24 size-[420px] rounded-full bg-emerald-100/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-800">
              <span className="size-1.5 rounded-full bg-brand-600" />
              {eyebrow}
            </div>

            <h1 className="mt-5 font-serif text-[length:var(--text-fluid-h1)] leading-[1.08] font-bold tracking-[-0.025em] text-neutral-900 [&_em]:font-semibold [&_em]:text-brand-600 [&_em]:italic">
              {headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              {lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={primaryHref}
                className="btn-kinetic inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-800"
              >
                {primaryLabel}
                <ArrowRight className="size-4" />
              </a>
              <a
                href="/guides"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3.5 text-sm font-semibold text-neutral-800 transition hover:border-brand-500 hover:text-brand-700"
              >
                Read the label guides
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-neutral-200/80 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-2xl font-bold text-neutral-900 num">{s.value}</div>
                  <div className="mt-0.5 text-xs text-neutral-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-neutral-200/80 bg-neutral-100 shadow-[0_24px_60px_-15px_rgba(15,61,46,0.18)]">
              <img
                src="/images/capsules-botanical.jpg"
                alt="Supplements on natural stone surrounded by sunlit botanical leaves"
                className="h-[320px] w-full object-cover object-center sm:h-[420px] lg:h-[460px]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/35 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="glass-panel absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/80 p-3.5 shadow-lg sm:right-6 sm:bottom-6 sm:left-6 sm:p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
                  <ShieldCheck className="size-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-neutral-900 sm:text-sm">{cardTitle}</div>
                  <div className="truncate text-[11px] text-neutral-600">{cardSubtitle}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
