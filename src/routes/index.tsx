import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { CatalogSection } from "@/components/editorial/catalog-section";
import { FeaturedRecommendations } from "@/components/editorial/featured-recommendations";
import { BestSellerSpotlights } from "@/components/editorial/best-seller-spotlights";
import { SupplementFactsExplorer } from "@/components/editorial/supplement-facts-explorer";
import { DecisionHelper } from "@/components/editorial/decision-helper";
import { getFeaturedGuides } from "@/lib/editorial/guides";
import { MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";
import { useCatalogStore } from "@/lib/editorial/cart-store";

import { CATALOG_PRODUCTS } from "@/lib/editorial/catalog";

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

  const heroProduct =
    CATALOG_PRODUCTS.find((p) => /glycinate/i.test(p.title) && p.image) ??
    CATALOG_PRODUCTS.find((p) => p.category === "Magnesium" && p.image) ??
    null;

  function jumpToMagnesium() {
    setSelectedCategory("Magnesium");
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <SiteShell>
      {/* 1. Hero: sage hero with headline, pedestal product and educational label cards */}
      <section className="relative overflow-hidden bg-[#d7e5cf]">
        <div
          className="pointer-events-none absolute -top-40 right-[-8%] size-[620px] rounded-full bg-[#e6efe0]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[-120px] left-[-120px] size-[320px] rounded-full bg-[#c9dcc1]/70"
          aria-hidden="true"
        />

        <div className="editorial-container relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:py-14">
          <div className="relative z-10">
            <h1 className="font-serif text-[2.9rem] leading-[1.02] font-normal tracking-[-0.02em] text-[#1f2d24] sm:text-6xl lg:text-[4.1rem]">
              Know what&rsquo;s
              <br />
              inside the
              <br />
              bottle
              <span className="text-[#3f6b47]">.</span>
            </h1>
            <div className="mt-6 h-px w-20 bg-[#3f6b47]" aria-hidden="true" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#3c4a40] sm:text-lg">
              We make supplement labels easier to understand. Compare ingredient forms, active doses
              and independent quality seals before you choose.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#facts-explorer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2f4d36] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#263f2c]"
              >
                Learn to read a label
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={jumpToMagnesium}
                className="inline-flex items-center rounded-xl border border-[#2f4d36]/30 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#1f2d24] transition hover:bg-white"
              >
                Browse supplements
              </button>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#3c4a40]">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-[#3f6b47]" aria-hidden="true" strokeWidth={2} />
                Clear label explanations
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-[#3f6b47]" aria-hidden="true" strokeWidth={2} />
                No paid rankings
              </li>
            </ul>
          </div>

          <div className="relative h-[430px] sm:h-[500px] lg:h-[560px]">
            {/* Stone pedestal */}
            <div
              className="absolute bottom-6 left-1/2 h-[120px] w-[86%] -translate-x-1/2 rounded-[50%] bg-[#efe9dc] shadow-[0_18px_30px_-12px_rgba(31,45,36,0.35)] sm:h-[150px]"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-[-6px] left-1/2 h-[130px] w-[96%] -translate-x-1/2 rounded-[50%] bg-[#e6dfcd] sm:h-[160px]"
              aria-hidden="true"
            />

            {/* Product photo */}
            {heroProduct?.image ? (
              <img
                src={heroProduct.image}
                alt={heroProduct.title}
                className="absolute bottom-16 left-1/2 h-[70%] w-auto -translate-x-1/2 object-contain mix-blend-multiply sm:bottom-20"
              />
            ) : null}

            {/* Floating educational cards */}
            <div className="absolute top-2 left-0 w-[31%] rounded-2xl bg-white/95 p-4 shadow-[0_12px_30px_-12px_rgba(31,45,36,0.25)] sm:p-4">
              <p className="text-sm font-semibold text-[#1f2d24]">Form check</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">
                Read the chemical form in brackets, next to each nutrient.
              </p>
            </div>
            <div className="absolute top-2 right-0 w-[31%] rounded-2xl bg-white/95 p-3 shadow-[0_12px_30px_-12px_rgba(31,45,36,0.25)] sm:p-4">
              <p className="text-sm font-semibold text-[#1f2d24]">Elemental dose</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">
                Check the true milligrams of the mineral, not the compound.
              </p>
            </div>
            <div className="absolute top-[42%] left-0 w-[31%] rounded-2xl bg-white/95 p-3 shadow-[0_12px_30px_-12px_rgba(31,45,36,0.25)] sm:p-4">
              <p className="text-sm font-semibold text-[#1f2d24]">Third-party seals</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">
                Look for independent USP or NSF marks, not generic claims.
              </p>
            </div>
            <div className="absolute top-[42%] right-0 w-[31%] rounded-2xl bg-white/95 p-3 shadow-[0_12px_30px_-12px_rgba(31,45,36,0.25)] sm:p-4">
              <p className="font-serif text-base font-semibold text-[#1f2d24]">How to read a panel</p>
              <ol className="mt-2 space-y-1 text-xs text-[#5a665d]">
                <li>1. Serving size</li>
                <li>2. Amount per serving</li>
                <li>3. % Daily Value</li>
              </ol>
            </div>

            {/* Badges */}
            <div className="absolute bottom-0 left-[8%] flex size-24 flex-col items-center justify-center rounded-[22px] bg-[#2f4d36] px-2 text-center text-[10px] font-bold tracking-wider text-white uppercase shadow-lg sm:size-28">
              <span className="mb-1 text-base" aria-hidden="true">
                ❦
              </span>
              Label first
              <span className="mt-0.5 text-[9px] font-medium tracking-normal normal-case">
                Know before you choose
              </span>
            </div>
            <div className="absolute right-[6%] bottom-0 flex size-24 flex-col items-center justify-center rounded-b-[18px] bg-[#3f6b47] px-2 text-center text-[11px] font-semibold text-white shadow-lg sm:size-28">
              <span className="text-xs" aria-hidden="true">
                ★ ★ ★
              </span>
              Our overall pick
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Recommendations (8 curated cards) */}
      <FeaturedRecommendations />

      {/* 2b. Best-seller spotlights: links to the iHerb and Solgar best-seller pages */}
      <BestSellerSpotlights />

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

      {/* 3. Interactive Amazon Product Catalog */}
      <CatalogSection />

      {/* 4. Interactive Sample Supplement Facts Panel with Capsules Botanical Backdrop */}
      <section id="facts-explorer" className="border-t border-neutral-200 bg-white py-14 sm:py-16">
        <div className="editorial-container">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              Label walkthrough
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-neutral-900 sm:text-4xl">
              How to read a Supplement Facts label
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
              Five checks, in the order that matters. Pick a step or click any line on the sample
              label to see what it tells you.
            </p>
          </div>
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
                  <th className="sticky left-0 z-10 bg-neutral-50 px-5 py-3.5">Form</th>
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
                    <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-bold text-neutral-900">{row.form}</td>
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

    </SiteShell>
  );
}
