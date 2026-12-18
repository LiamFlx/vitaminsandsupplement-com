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
import { MagneticAnchor } from "@/components/editorial/magnetic-anchor";
import { buildAmazonDpUrl } from "@/lib/site-config";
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
      {/* 1. Hero: headline, one clear next step, and a framed product card */}
      <section className="relative overflow-hidden border-b border-neutral-200 bg-gradient-to-b from-brand-50/70 via-[#fbfaf6] to-[#fbfaf6]">
        <div className="editorial-container relative py-14 sm:py-18 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
                <span className="h-px w-6 bg-brand-600" aria-hidden="true" />
                Independent supplement literacy
              </p>

              <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.04] font-bold tracking-[-0.03em] text-neutral-950 sm:text-6xl">
                Read the label
                <span className="block font-semibold text-brand-700 italic">before you trust</span>
                the bottle.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
                We decode chemical forms, elemental dosing and third-party seals first, then point
                you to the matching Amazon listing. No paid brand rankings.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticAnchor
                  href={buildAmazonDpUrl("B001F71XAI")}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="btn-kinetic inline-flex items-center gap-2 rounded-full bg-brand-900 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-900/15 hover:bg-brand-800"
                >
                  Shop the overall pick on Amazon
                  <ArrowRight className="size-4" aria-hidden="true" />
                </MagneticAnchor>
                <a
                  href="#facts-explorer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-semibold text-neutral-900 transition hover:border-brand-600 hover:text-brand-700"
                >
                  Step through a label
                </a>
              </div>

              <ul className="mt-10 grid gap-3 border-t border-neutral-200 pt-7 text-sm text-neutral-700 sm:grid-cols-3">
                {["Forms explained", "Direct Amazon links", "No paid rankings"].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-medium">
                    <Check className="size-4 text-brand-600" aria-hidden="true" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-[32px] bg-brand-900 p-5 shadow-[0_30px_80px_-30px_rgba(15,61,46,0.55)] sm:p-7">
                <div
                  className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-emerald-400/20 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between text-xs font-semibold tracking-wider text-emerald-200 uppercase">
                  <span>Example label</span>
                  <span>Magnesium glycinate</span>
                </div>

                <div className="relative mt-4 flex h-[320px] items-center justify-center rounded-2xl bg-white sm:h-[380px]">
                  {heroProduct?.image ? (
                    <img
                      src={heroProduct.image}
                      alt={heroProduct.title}
                      className="h-[84%] w-auto object-contain mix-blend-multiply"
                    />
                  ) : null}
                </div>

                <div className="relative mt-4 flex flex-wrap gap-2">
                  {["Glycinate form", "100% chelated", "200 mg per serving"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="font-serif text-lg font-bold text-white">Read the label, then shop</p>
                    <button
                      type="button"
                      onClick={jumpToMagnesium}
                      className="mt-0.5 text-xs font-semibold text-emerald-200 underline-offset-4 hover:underline"
                    >
                      Browse magnesium products
                    </button>
                  </div>
                  <a
                    href="#facts-explorer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-900 transition hover:bg-emerald-50"
                  >
                    Step through
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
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
