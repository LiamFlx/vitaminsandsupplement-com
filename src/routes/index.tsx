import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Sparkles, Scale } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { SupplementFactsExplorer } from "@/components/editorial/supplement-facts-explorer";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { DecisionHelper } from "@/components/editorial/decision-helper";
import { getFeaturedGuides } from "@/lib/editorial/guides";
import { HOMEPAGE_PATTERN_CARDS, MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const FOUR_PART_METHOD = [
  {
    step: "01",
    title: "Identify the chemical form",
    body: "Look inside the parentheses next to each nutrient. Bisglycinate, cholecalciferol, and re-esterified triglycerides behave very differently from oxide, D2, or ethyl esters.",
  },
  {
    step: "02",
    title: "Check elemental or active yield",
    body: "Ignore headline compound weights on the front label. Verify elemental magnesium, EPA + DHA sums, or mcg-to-IU conversions per actual serving.",
  },
  {
    step: "03",
    title: "Scan for blends & fillers",
    body: "Watch out for 'buffered' minerals, proprietary blends that hide individual weights, and unnecessary synthetic dyes in Other Ingredients.",
  },
  {
    step: "04",
    title: "Verify third-party testing",
    body: "Look for independent seals—USP Verified, NSF Certified, Informed Choice, or IFOS—rather than generic 'GMP' or 'Lab Tested' marketing badges.",
  },
];

function HomePage() {
  const featuredGuides = getFeaturedGuides();

  return (
    <SiteShell>
      {/* 1. Hero / Readable Value Proposition */}
      <section className="border-b border-line bg-gradient-to-b from-primary-50/70 via-surface to-bg py-14 sm:py-20">
        <div className="editorial-container">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-primary-800 uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Calm, Label-First Supplement Literacy
            </span>
            <h1 className="mt-5 font-serif text-4xl leading-tight font-bold tracking-tight text-neutral-900 sm:text-5xl">
              Understand the form and label first. Choose a product pattern second.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
              VitaminsandSupplement.com is an independent editorial guide to reading Supplement
              Facts panels, comparing chemical forms, and spotting label traps—without fake brand
              rankings or hype.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/guides"
                className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
              >
                Browse all 8 guides
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/comparisons"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-surface px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-primary-400 hover:bg-primary-50/50"
              >
                Compare magnesium & D3 forms
              </Link>
            </div>
          </div>

          {/* 3. Trust Notes */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-neutral-900">
                <BookOpen className="size-4.5 text-primary-600" aria-hidden="true" />
                Forms & labels first
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                Every guide starts with chemical forms, elemental dosing, and bioavailability
                before pointing to any shopping search.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-neutral-900">
                <ShieldCheck className="size-4.5 text-primary-600" aria-hidden="true" />
                No fake brand rankings
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                We do not publish paid "Top 10" lists. Shopping buttons open transparent Amazon
                search patterns filtered by form and testing standard.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-neutral-900">
                <Scale className="size-4.5 text-primary-600" aria-hidden="true" />
                Clear paid-link disclosure
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                Outbound Amazon buttons are paid Associates search links. See our{" "}
                <Link to="/affiliate-disclosure" className="font-medium text-primary-700 underline">
                  Affiliate Disclosure
                </Link>{" "}
                and{" "}
                <Link to="/medical-disclaimer" className="font-medium text-primary-700 underline">
                  Medical Disclaimer
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Sample Supplement Facts Panel */}
      <section className="py-14 sm:py-16">
        <div className="editorial-container">
          <SupplementFactsExplorer />
        </div>
      </section>

      {/* 4. Featured Guides */}
      <section className="border-y border-line bg-surface py-14 sm:py-16">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
                Editorial Guides
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                Featured Label & Form Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              View all 8 guides
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-bg p-6 transition-all hover:border-primary-300 hover:bg-surface hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span className="font-semibold text-primary-700">{guide.categoryLabel}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-bold text-neutral-900 group-hover:text-primary-700">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Four-Part Method */}
      <section className="py-14 sm:py-16">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
                How We Evaluate Labels
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                The Four-Part Method
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Run any bottle through these four checks in under a minute before comparing price.
              </p>
            </div>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Read full methodology
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PART_METHOD.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm"
              >
                <span className="font-serif text-2xl font-bold text-primary-600 num">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Three Amazon-Ready Pattern Cards */}
      <section className="border-y border-line bg-surface py-14 sm:py-16">
        <div className="editorial-container">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Product Patterns, Not Brand Hype
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
              Three Amazon-Ready Label Patterns
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Each button opens a targeted Amazon search built around chemical form and third-party
              testing—so you can compare transparent bottles directly.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {HOMEPAGE_PATTERN_CARDS.map((card) => (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-bg p-6 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-primary-100 px-2.5 py-0.5 text-[11px] font-semibold text-primary-800">
                    {card.badge}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-bold text-neutral-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {card.patternSummary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-neutral-700">
                    {card.labelRules.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-primary-600"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3 border-t border-line pt-4">
                  <AmazonPatternButton
                    searchQuery={card.searchQuery}
                    label={card.buttonLabel}
                    className="w-full"
                  />
                  <Link
                    to="/guides/$slug"
                    params={{ slug: card.guideSlug }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary-700 hover:text-primary-800"
                  >
                    Read the label guide
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Magnesium Comparison Table */}
      <section className="py-14 sm:py-16">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
                Quick Reference
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                Magnesium Forms at a Glance
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                How the five common magnesium forms compare on elemental density, gut tolerance, and
                what to check on the bottle.
              </p>
            </div>
            <Link
              to="/comparisons"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              All comparisons
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-neutral-50 text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                  <th className="px-5 py-3.5">Form</th>
                  <th className="px-4 py-3.5">Elemental %</th>
                  <th className="px-4 py-3.5">Absorption</th>
                  <th className="px-4 py-3.5">GI Tolerance</th>
                  <th className="px-4 py-3.5">Typical Use</th>
                  <th className="px-4 py-3.5">Label Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MAGNESIUM_COMPARISON.map((row) => (
                  <tr key={row.form} className="hover:bg-neutral-50/70">
                    <td className="px-5 py-3.5 font-semibold text-neutral-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-neutral-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-neutral-600">{row.typicalUse}</td>
                    <td className="px-4 py-3.5 text-xs text-primary-800">{row.labelNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Two-Question Decision Helper */}
      <section className="border-t border-line bg-neutral-100/70 py-14 sm:py-16">
        <div className="editorial-container">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Interactive Helper
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
              Two-Question Pattern Helper
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Pick your focus and label priority to see which form to look for first.
            </p>
          </div>
          <DecisionHelper />
        </div>
      </section>
    </SiteShell>
  );
}
