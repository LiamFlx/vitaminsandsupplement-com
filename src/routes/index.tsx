import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { CatalogSection } from "@/components/editorial/catalog-section";
import { FeaturedRecommendations } from "@/components/editorial/featured-recommendations";
import { SupplementFactsExplorer } from "@/components/editorial/supplement-facts-explorer";
import { DecisionHelper } from "@/components/editorial/decision-helper";
import { getFeaturedGuides } from "@/lib/editorial/guides";
import { MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";
import { useCatalogStore } from "@/lib/editorial/cart-store";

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
  const { setSelectedCategory } = useCatalogStore();

  function jumpToMagnesium() {
    setSelectedCategory("Magnesium");
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <SiteShell>
      {/* 1. Deep Emerald Storefront Hero with Botanical Background */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <img
          src="/images/hero-botanical.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-800/55"
          aria-hidden="true"
        />
        <div className="editorial-container relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur-sm">
                <span className="size-2 rounded-full bg-emerald-400" />
                Forms &amp; Labels First • Curated iHerb Collection
              </div>
              <h1 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Science-backed daily nutrition, simplified.
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                Browse top-rated iHerb supplements from NOW Foods, Doctor&apos;s Best, Sports
                Research, Carlson, and Garden of Life—paired with calm, label-first guides so you
                know what to check before you buy.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 shadow-sm transition hover:bg-emerald-50"
                >
                  Shop Best Sellers
                  <ArrowRight className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={jumpToMagnesium}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20"
                >
                  Explore Magnesium
                </button>
              </div>
            </div>

            {/* Trust Stats Card */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">4.7★</p>
                  <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                    Average rating across top picks
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">20+</p>
                  <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                    Curated iHerb catalog products
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">₪</p>
                  <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                    Local ILS pricing ready
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">100%</p>
                  <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                    Label-first, no fake rankings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive iHerb Product Catalog */}
      <CatalogSection />

      {/* 3. Featured Recommendations (8 curated cards) */}
      <FeaturedRecommendations />

      {/* 3. Interactive Sample Supplement Facts Panel */}
      <section id="facts-explorer" className="border-t border-slate-200 bg-white py-12">
        <div className="editorial-container">
          <SupplementFactsExplorer />
        </div>
      </section>

      {/* 4. Featured Label & Form Guides */}
      <section className="py-12">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                Editorial Library
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Featured Label &amp; Form Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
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
                className="group card-hover flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-bold text-brand-800">
                      {guide.categoryLabel}
                    </span>
                    <span className="text-slate-500">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-brand-700">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.summary}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Four-Part Method */}
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                How We Evaluate Labels
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                The Four-Part Method
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Run any bottle through these four checks in under a minute before comparing price.
              </p>
            </div>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Read full methodology
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PART_METHOD.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-900 text-xs font-extrabold text-white num">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Magnesium Comparison Table */}
      <section className="py-12">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                Quick Reference
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Magnesium Forms at a Glance
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                How the five common magnesium forms compare on elemental density, gut tolerance, and
                what to check on the bottle.
              </p>
            </div>
            <Link
              to="/comparisons"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              All comparisons
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-brand-50 text-xs font-bold tracking-wider text-brand-900 uppercase">
                  <th className="px-5 py-3.5">Form</th>
                  <th className="px-4 py-3.5">Elemental %</th>
                  <th className="px-4 py-3.5">Absorption</th>
                  <th className="px-4 py-3.5">GI Tolerance</th>
                  <th className="px-4 py-3.5">Typical Use</th>
                  <th className="px-4 py-3.5">Label Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MAGNESIUM_COMPARISON.map((row) => (
                  <tr key={row.form} className="hover:bg-brand-50/40">
                    <td className="px-5 py-3.5 font-bold text-slate-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-slate-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-slate-600">{row.typicalUse}</td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-brand-700">
                      {row.labelNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Two-Question Decision Helper */}
      <section className="pb-12">
        <div className="editorial-container">
          <div className="mb-6 max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
              Interactive Helper
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Two-Question Pattern Helper
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Pick your focus and label priority to see which form to look for first.
            </p>
          </div>
          <DecisionHelper />
        </div>
      </section>
    </SiteShell>
  );
}
