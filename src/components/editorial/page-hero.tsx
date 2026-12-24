import { CountUp } from "@/components/motion/count-up";
import { MagneticAnchor } from "@/components/editorial/magnetic-anchor";
import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";

export interface HeroStat {
  value: string;
  label: string;
}

export interface TopPick {
  brand: string;
  title: string;
  rating: number;
  price?: number | null;
}

interface PageHeroProps {
  eyebrow: string;
  /** Headline. Wrap the emphasized phrase in <em> to render it in the accent color. */
  headline: ReactNode;
  lead: string;
  stats: HeroStat[];
  primaryHref: string;
  primaryLabel: string;
  /** Title of the live-price panel. */
  cardTitle: string;
  cardSubtitle: string;
  /** Most-bought products shown under the live-price line. */
  topPicks?: TopPick[];
}

/**
 * Best-seller landing hero: full-screen botanical cover, copy and CTAs on the left,
 * a live-price panel with the top picks on the right (stacked under the copy on phones).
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
  topPicks,
}: PageHeroProps) {
  return (
    <InnerPageHero
      eyebrow={eyebrow}
      title={headline}
      lead={lead}
      asideOnMobile
      background={{
        src: "/images/capsules-botanical.jpg",
        alt: "Supplements on natural stone surrounded by sunlit botanical leaves",
      }}
      aside={
        <div className="glass-panel rounded-3xl border border-white/70 p-5 text-neutral-900 shadow-2xl sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-600" />
                </span>
                <span className="truncate text-sm font-bold">{cardTitle}</span>
              </div>
              <div className="mt-0.5 text-xs text-neutral-600">{cardSubtitle}</div>
            </div>
          </div>

          {topPicks && topPicks.length > 0 && (
            <>
              <p className="mt-5 text-[11px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                Most-bought picks
              </p>
              <ul className="mt-2 divide-y divide-neutral-200/80">
                {topPicks.map((pick) => (
                  <li
                    key={`${pick.brand}-${pick.title}`}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wide text-brand-700 uppercase">
                        {pick.brand}
                      </p>
                      <p className="truncate text-sm font-semibold">{pick.title}</p>
                      <p className="text-xs text-neutral-500">{pick.rating.toFixed(1)} ★</p>
                    </div>
                    <span className="shrink-0 font-serif text-lg font-bold num">
                      {typeof pick.price === "number" ? `$${pick.price.toFixed(2)}` : "–"}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-3.5">
        <MagneticAnchor
          href={primaryHref}
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-sm hover:bg-brand-50"
        >
          {primaryLabel}
          <ArrowRight className="size-4" />
        </MagneticAnchor>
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
            className="flex flex-col-reverse rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 backdrop-blur-sm"
          >
            {/* Term before value in the DOM, value shown on top */}
            <dt className="mt-0.5 text-xs text-white/80">{s.label}</dt>
            <dd className="font-serif text-2xl font-bold text-white num">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </InnerPageHero>
  );
}
