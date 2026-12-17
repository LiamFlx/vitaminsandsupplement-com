import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Droplets,
  FileSearch,
  FlaskConical,
  HeartPulse,
  Pill,
  Scale,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { SupplementFactsExplorer } from "@/components/editorial/supplement-facts-explorer";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { DecisionHelper } from "@/components/editorial/decision-helper";
import { getFeaturedGuides } from "@/lib/editorial/guides";
import { CATEGORIES, HOMEPAGE_PATTERN_CARDS, MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";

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

const CATEGORY_ICONS = {
  minerals: FlaskConical,
  "fat-soluble-vitamins": Sun,
  "omega-fatty-acids": Droplets,
  "daily-foundations": HeartPulse,
  "label-literacy": FileSearch,
} as const;

function PatternBottleIllustration({ index }: { index: number }) {
  const accent = index === 0 ? "#458500" : index === 1 ? "#d97706" : "#0284c7";
  const soft = index === 0 ? "#e3f0d3" : index === 1 ? "#fef3c7" : "#e0f2fe";

  return (
    <div className="flex h-28 items-center justify-center rounded-xl bg-primary-50/70 p-3">
      <svg viewBox="0 0 120 80" className="h-22 w-32" fill="none" aria-hidden="true">
        <rect x="38" y="10" width="44" height="10" rx="3" fill="#d1d5db" />
        <rect x="33" y="20" width="54" height="52" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
        <rect x="39" y="30" width="42" height="28" rx="4" fill={soft} />
        <rect x="44" y="36" width="22" height="4" rx="2" fill={accent} />
        <rect x="44" y="43" width="32" height="3" rx="1.5" fill="#6b7280" opacity="0.6" />
        <rect x="44" y="49" width="26" height="3" rx="1.5" fill="#6b7280" opacity="0.45" />
        <circle cx="93" cy="58" r="10" fill={accent} opacity="0.14" />
        <path d="M89 58l2.5 2.5L97 55" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function HomePage() {
  const featuredGuides = getFeaturedGuides();

  return (
    <SiteShell>
      {/* 1. iHerb-Inspired Split Hero Banner */}
      <section className="py-6 sm:py-8">
        <div className="editorial-container">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Primary Hero Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 via-white to-primary-50/40 p-6 shadow-sm sm:p-9 lg:col-span-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  <Pill className="size-3.5 text-amber-700" aria-hidden="true" />
                  Label-First Supplement Guide
                </span>
                <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.6rem]">
                  Understand the form and label first.{" "}
                  <span className="text-primary-600">Choose a product pattern second.</span>
                </h1>
                <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-neutral-600">
                  VitaminsandSupplement.com helps you read Supplement Facts panels, compare
                  bioavailable chemical forms, and verify independent testing seals—before clicking
                  any shopping link.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-primary-700"
                >
                  Browse all 8 guides
                  <ArrowRight className="size-4" />
                </Link>
                <a
                  href="#facts-explorer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-neutral-800 transition-colors hover:border-primary-500 hover:text-primary-700"
                >
                  Step through a label
                </a>
              </div>
            </div>

            {/* Right Side Quick-Action Cards (Storefront Promo Style) */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <Link
                to="/guides/$slug"
                params={{ slug: "glycinate-vs-citrate-vs-threonate" }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all hover:border-primary-400 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-md bg-primary-100 px-2.5 py-0.5 text-[11px] font-bold text-primary-800">
                    Most Read Comparison
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-neutral-900 group-hover:text-primary-600">
                    Glycinate vs. Citrate vs. Threonate
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    Compare gut tolerance, elemental %, and cost per 100 mg before buying magnesium.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                  Compare forms
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                to="/guides/$slug"
                params={{ slug: "third-party-testing" }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all hover:border-primary-400 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    Quality &amp; Purity
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-neutral-900 group-hover:text-primary-600">
                    What USP, NSF &amp; IFOS Actually Verify
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    Why &ldquo;GMP Certified&rdquo; is just the legal baseline—and which seals audit
                    finished bottles.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                  Read testing guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* 2. Trust Notes Strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-xs">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <BookOpen className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-bold text-neutral-900">Forms &amp; labels first</div>
                <p className="mt-0.5 text-xs text-neutral-600">
                  Elemental dosing, carrier oils, and bioavailability explained before shopping.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-xs">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <ShieldCheck className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-bold text-neutral-900">No fake brand rankings</div>
                <p className="mt-0.5 text-xs text-neutral-600">
                  No paid &ldquo;Top 10&rdquo; lists. Buttons open transparent Amazon pattern searches.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-xs">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Scale className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-bold text-neutral-900">Clear paid-link disclosure</div>
                <p className="mt-0.5 text-xs text-neutral-600">
                  Outbound links use an Associates tag. See{" "}
                  <Link to="/affiliate-disclosure" className="font-semibold text-primary-700 underline">
                    Disclosure
                  </Link>{" "}
                  &amp;{" "}
                  <Link to="/medical-disclaimer" className="font-semibold text-primary-700 underline">
                    Disclaimer
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. iHerb-Style Category Icon Tiles */}
      <section className="py-6">
        <div className="editorial-container">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-neutral-900 sm:text-xl">
              Browse by Supplement Category
            </h2>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700"
            >
              View all categories
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <Link
                  key={cat.id}
                  to="/categories"
                  className="group flex flex-col items-center rounded-xl border border-line bg-surface p-4 text-center shadow-xs transition-all hover:border-primary-400 hover:bg-primary-50/40"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="mt-2.5 text-sm font-bold text-neutral-900">{cat.name}</span>
                  <span className="mt-0.5 text-[11px] text-neutral-500">{cat.focusLabel}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Three Amazon-Ready Pattern Cards (Storefront Merchandising Style) */}
      <section className="py-10">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-primary-700 uppercase">
                Verified Search Patterns
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                Three Amazon-Ready Label Patterns
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-neutral-600">
                Skip sponsored brand rankings. Each card opens an Amazon search filtered to the
                exact chemical form and third-party testing standard.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {HOMEPAGE_PATTERN_CARDS.map((card, idx) => (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-primary-100 px-2.5 py-0.5 text-[11px] font-bold text-primary-800">
                      {card.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-700">
                      Label-Verified Pattern
                    </span>
                  </div>

                  <PatternBottleIllustration index={idx} />

                  <h3 className="mt-4 text-lg font-extrabold text-neutral-900">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {card.patternSummary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-line pt-3.5 text-xs text-neutral-700">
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

                <div className="mt-5 space-y-2.5 border-t border-line pt-4">
                  <AmazonPatternButton
                    searchQuery={card.searchQuery}
                    label={card.buttonLabel}
                    className="w-full"
                  />
                  <Link
                    to="/guides/$slug"
                    params={{ slug: card.guideSlug }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary-700 hover:text-primary-800"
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

      {/* 5. Interactive Sample Supplement Facts Panel */}
      <section id="facts-explorer" className="py-8 sm:py-10">
        <div className="editorial-container">
          <SupplementFactsExplorer />
        </div>
      </section>

      {/* 6. Featured Guides */}
      <section className="py-10">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-primary-700 uppercase">
                Editorial Library
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                Featured Label &amp; Form Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
            >
              View all 8 guides
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all hover:border-primary-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded bg-primary-50 px-2 py-0.5 font-bold text-primary-700">
                      {guide.categoryLabel}
                    </span>
                    <span className="text-neutral-500">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-neutral-900 group-hover:text-primary-600">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. The Four-Part Method */}
      <section className="border-y border-line bg-surface py-12">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-primary-700 uppercase">
                How We Evaluate Labels
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                The Four-Part Method
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Run any bottle through these four checks in under a minute before comparing price.
              </p>
            </div>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
            >
              Read full methodology
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PART_METHOD.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-line bg-bg p-5"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary-600 text-xs font-extrabold text-white num">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Magnesium Comparison Table */}
      <section className="py-12">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-primary-700 uppercase">
                Quick Reference
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                Magnesium Forms at a Glance
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                How the five common magnesium forms compare on elemental density, gut tolerance, and
                what to check on the bottle.
              </p>
            </div>
            <Link
              to="/comparisons"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700"
            >
              All comparisons
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface shadow-xs">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-primary-50/70 text-xs font-bold tracking-wider text-primary-900 uppercase">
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
                  <tr key={row.form} className="hover:bg-primary-50/30">
                    <td className="px-5 py-3.5 font-bold text-neutral-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-neutral-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-neutral-600">{row.typicalUse}</td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-primary-700">
                      {row.labelNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. Two-Question Decision Helper */}
      <section className="pb-12">
        <div className="editorial-container">
          <div className="mb-6 max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-primary-700 uppercase">
              Interactive Helper
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              Two-Question Pattern Helper
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Pick your focus and label priority to see which form to look for first.
            </p>
          </div>
          <DecisionHelper />
        </div>
      </section>
    </SiteShell>
  );
}
