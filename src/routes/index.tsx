import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FileSearch, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";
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
      {/* 1. Luminous Sunlit Botanical Hero */}
      <section className="relative overflow-hidden border-b border-neutral-200 bg-[#d7e8e5]">
        <img
          src="/images/hero-botanical.jpg"
          alt="Sunlit botanical leaves and natural stone surface"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* Gentle light mist gradient so typography stays crisp while the botanical photo shines */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/10 lg:via-white/70"
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-xl backdrop-blur-md sm:p-9 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700">
                <Sparkles className="size-3.5 text-brand-600" aria-hidden="true" />
                Forms &amp; Labels First · Curated iHerb Collection
              </div>

              <h1 className="mt-4 font-serif text-3xl leading-tight font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
                Science-backed daily nutrition,{" "}
                <span className="text-brand-600">calmly explained.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700">
                Understand chemical forms, elemental doses, and Supplement Facts labels first—then
                browse curated iHerb &amp; Amazon supplement patterns with zero hype or fake brand
                rankings.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-800"
                >
                  Browse Supplement Catalog
                  <ArrowRight className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={jumpToMagnesium}
                  className="inline-flex items-center rounded-full border border-neutral-300 bg-white/90 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-brand-500 hover:text-brand-700"
                >
                  Explore Magnesium
                </button>
              </div>
            </div>

            {/* Frosted Trust Stats Floating Over Sunlit Photo */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-lg backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-brand-900 sm:text-3xl num">4.7★</p>
                <p className="mt-1 text-xs font-medium text-neutral-600">
                  Average rating across curated picks
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-lg backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-brand-900 sm:text-3xl num">20+</p>
                <p className="mt-1 text-xs font-medium text-neutral-600">
                  iHerb catalog products in stock
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-lg backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-brand-900 sm:text-3xl">8 Guides</p>
                <p className="mt-1 text-xs font-medium text-neutral-600">
                  Deep-dive form &amp; label explainers
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-lg backdrop-blur-md">
                <p className="font-serif text-2xl font-bold text-brand-900 sm:text-3xl num">100%</p>
                <p className="mt-1 text-xs font-medium text-neutral-600">
                  Independent, no paid rankings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation & Trust Strip */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="editorial-container grid grid-cols-2 gap-3 py-4 sm:grid-cols-4">
          <a
            href="#catalog"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <FlaskConical className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>iHerb Product Catalog</span>
          </a>
          <a
            href="#recommendations"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <ShieldCheck className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>8 Top Recommendations</span>
          </a>
          <a
            href="#facts-explorer"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <FileSearch className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>Step Through a Label</span>
          </a>
          <Link
            to="/guides"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <BookOpen className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>Read All 8 Guides</span>
          </Link>
        </div>
      </section>

      {/* 2. Featured Recommendations (8 curated cards) */}
      <FeaturedRecommendations />

      {/* 3. Interactive iHerb Product Catalog */}
      <CatalogSection />

      {/* 4. Interactive Sample Supplement Facts Panel with Capsules Botanical Backdrop */}
      <section
        id="facts-explorer"
        className="relative overflow-hidden border-t border-neutral-200 bg-neutral-50 py-14"
      >
        <img
          src="/images/capsules-botanical.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="editorial-container relative z-10">
          <SupplementFactsExplorer />
        </div>
      </section>

      {/* 5. Featured Label & Form Guides */}
      <section className="border-t border-neutral-200 bg-white py-14">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
                Editorial Library
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                Featured Label &amp; Form Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              View all 8 guides
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="group card-hover flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/50 p-6 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-semibold text-brand-800">
                      {guide.categoryLabel}
                    </span>
                    <span className="text-neutral-500">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-neutral-900 group-hover:text-brand-600">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Four-Part Method with Botanical Herbs Accent */}
      <section className="relative overflow-hidden border-y border-neutral-200 bg-neutral-50 py-14">
        <img
          src="/images/botanical-herbs.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="editorial-container relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
                How We Evaluate Labels
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                The Four-Part Method
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Run any bottle through these four checks in under a minute before comparing price.
              </p>
            </div>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              Read full methodology
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PART_METHOD.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-900 text-xs font-extrabold text-white num">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Magnesium Comparison Table */}
      <section className="bg-white py-14">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
                Quick Reference
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
                Magnesium Forms at a Glance
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                How the five common magnesium forms compare on elemental density, gut tolerance, and
                what to check on the bottle.
              </p>
            </div>
            <Link
              to="/comparisons"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              All comparisons
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-brand-50 text-xs font-bold tracking-wider text-brand-900 uppercase">
                  <th className="px-5 py-3.5">Form</th>
                  <th className="px-4 py-3.5">Elemental %</th>
                  <th className="px-4 py-3.5">Absorption</th>
                  <th className="px-4 py-3.5">GI Tolerance</th>
                  <th className="px-4 py-3.5">Typical Use</th>
                  <th className="px-4 py-3.5">Label Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {MAGNESIUM_COMPARISON.map((row) => (
                  <tr key={row.form} className="hover:bg-brand-50/40">
                    <td className="px-5 py-3.5 font-bold text-neutral-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-neutral-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-neutral-600">{row.typicalUse}</td>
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

      {/* 8. Two-Question Decision Helper with Luminous Sage Waves */}
      <section className="relative overflow-hidden border-t border-neutral-200 bg-neutral-50 py-14">
        <img
          src="/images/sage-waves-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="editorial-container relative z-10">
          <div className="mb-6 max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              Interactive Helper
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900">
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
