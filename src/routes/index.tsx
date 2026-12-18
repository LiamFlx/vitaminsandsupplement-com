import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Atom, Check, Droplet, Leaf, ListChecks, ShieldCheck, Star } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { CatalogSection } from "@/components/editorial/catalog-section";
import { FeaturedRecommendations } from "@/components/editorial/featured-recommendations";
import { BestSellerSpotlights } from "@/components/editorial/best-seller-spotlights";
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
      {/* 1. Hero: sage hero, pedestal bottle and educational label cards */}
      <section className="relative overflow-hidden bg-[#d5e3cc]">
        <div
          className="pointer-events-none absolute -top-48 right-[-10%] size-[760px] rounded-full bg-[#e4eedd]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-32 -left-32 size-[380px] rounded-full bg-[#c8dabd]/60"
          aria-hidden="true"
        />

        <div className="editorial-container relative grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:py-10">
          <div className="relative z-10">
            <h1 className="font-serif text-[3rem] leading-[1.0] font-normal tracking-[-0.025em] text-[#1d2a21] sm:text-[4.2rem] lg:text-[4.6rem]">
              Know what&rsquo;s
              <br />
              inside the
              <br />
              bottle
              <span className="text-[#3f6b47]">.</span>
            </h1>
            <div className="mt-7 h-px w-24 bg-[#3f6b47]" aria-hidden="true" />
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#36453b] sm:text-xl">
              We make supplement labels easier to understand. Compare ingredient forms, active doses
              and independent quality seals before you choose.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#facts-explorer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2c4a33] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#2c4a33]/20 transition hover:bg-[#213a27]"
              >
                Learn to read a label
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={jumpToMagnesium}
                className="inline-flex items-center rounded-xl border border-[#2c4a33]/25 bg-[#f4f7f1] px-7 py-4 text-base font-semibold text-[#1d2a21] transition hover:bg-white"
              >
                Browse supplements
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-base text-[#36453b]">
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

          {/* Phone layout: stacked, no overlap */}
          <div className="sm:hidden">
            <div className="mx-auto w-[170px]">
              <div className="mx-auto h-[34px] w-[110px] rounded-t-[8px] bg-[repeating-linear-gradient(90deg,#2b2b2a_0px,#2b2b2a_4px,#3d3d3b_4px,#3d3d3b_6px)]" />
              <div className="relative h-[190px] overflow-hidden rounded-t-[10px] rounded-b-[30px] bg-gradient-to-r from-[#4e2611] via-[#8d4e1f] to-[#4e2611]">
                <div className="absolute inset-x-3 top-[28%] flex h-[48%] flex-col items-center justify-center rounded-md bg-[#f2ecdc] px-2 text-center">
                  <span className="font-serif text-[20px] leading-none text-[#1d2a21]">Magnesium</span>
                  <span className="mt-1 text-[9px] tracking-[0.2em] text-[#3f5a45] uppercase">Bisglycinate</span>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { icon: Atom, title: "Form check", text: "Read the chemical form in brackets." },
                { icon: Droplet, title: "Elemental dose", text: "Check the mineral's milligrams." },
                { icon: ShieldCheck, title: "Third-party seals", text: "Look for USP or NSF marks." },
                { icon: ListChecks, title: "How to read a panel", text: "Serving size, amount, % DV." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl bg-white p-4 shadow-[0_10px_24px_-14px_rgba(29,42,33,0.28)]">
                  <Icon className="size-4 text-[#3f6b47]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-[#1d2a21]">{title}</p>
                  <p className="mt-1 text-xs leading-snug text-[#5a665d]">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-center gap-4">
              <span className="flex h-16 w-16 flex-col items-center justify-center bg-[#2c4a33] text-center text-[8px] font-bold tracking-wider text-white uppercase [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
                Label first
              </span>
              <span className="flex h-16 w-14 flex-col items-center justify-center bg-[#3f6b47] text-center font-serif text-[10px] leading-tight text-white [clip-path:polygon(0%_0%,100%_0%,100%_100%,50%_86%,0%_100%)]">
                Our overall pick
              </span>
            </div>
          </div>

          {/* Desktop layout: composed around the bottle */}
          <div className="relative mx-auto hidden h-[440px] w-full max-w-[600px] sm:block sm:h-[460px] lg:h-[470px]">
            {/* Pedestal */}
            <div className="absolute bottom-[38px] left-1/2 h-[110px] w-[100%] -translate-x-1/2 rounded-[50%] bg-[#f1ebdd] shadow-[0_10px_20px_-8px_rgba(29,42,33,0.25)]" aria-hidden="true" />
            <div className="absolute bottom-[-6px] left-1/2 h-[90px] w-[94%] -translate-x-1/2 rounded-b-[60px] bg-gradient-to-b from-[#e7dfcb] to-[#d8cfb8]" aria-hidden="true" />

            {/* Amber bottle (generic illustration, no product claims) */}
            <div className="absolute bottom-[110px] left-1/2 w-[230px] -translate-x-1/2" aria-hidden="true">
              <div className="mx-auto h-[52px] w-[150px] rounded-t-[10px] bg-[repeating-linear-gradient(90deg,#2b2b2a_0px,#2b2b2a_4px,#3d3d3b_4px,#3d3d3b_6px)] shadow-inner" />
              <div className="relative h-[290px] overflow-hidden rounded-t-[12px] rounded-b-[44px] bg-gradient-to-r from-[#4e2611] via-[#8d4e1f] to-[#4e2611] shadow-[inset_0_0_30px_rgba(0,0,0,0.35)]">
                <div className="absolute top-0 bottom-0 left-5 w-5 bg-white/15 blur-[1px]" />
                <div className="absolute inset-x-4 top-[30%] flex h-[46%] flex-col items-center justify-center rounded-md bg-[#f2ecdc] px-3 text-center shadow-sm">
                  <span className="font-serif text-[26px] leading-none text-[#1d2a21]">Magnesium</span>
                  <span className="mt-1 text-[11px] tracking-[0.22em] text-[#3f5a45] uppercase">Bisglycinate</span>
                  <span className="mt-3 h-px w-10 bg-[#3f6b47]" />
                  <span className="mt-2 text-[9px] tracking-[0.2em] text-[#5a665d] uppercase">Dietary supplement</span>
                </div>
              </div>
            </div>

            {/* Floating educational cards */}
            <div className="absolute top-2 left-0 w-[29%] rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_-14px_rgba(29,42,33,0.28)] sm:p-4">
              <span className="flex size-9 items-center justify-center rounded-full border border-[#3f6b47]/40 text-[#3f6b47]">
                <Atom className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-[#1d2a21]">Form check</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">Read the chemical form in brackets, next to each nutrient.</p>
            </div>
            <div className="absolute top-2 right-0 w-[29%] rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_-14px_rgba(29,42,33,0.28)] sm:p-4">
              <span className="flex size-9 items-center justify-center rounded-full border border-[#3f6b47]/40 text-[#3f6b47]">
                <Droplet className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-[#1d2a21]">Elemental dose</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">Check the mineral's milligrams, not the compound's.</p>
            </div>
            <div className="absolute top-[42%] left-0 w-[29%] rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_-14px_rgba(29,42,33,0.28)] sm:p-4">
              <span className="flex size-9 items-center justify-center rounded-full border border-[#3f6b47]/40 text-[#3f6b47]">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-[#1d2a21]">Third-party seals</p>
              <p className="mt-1 text-xs leading-snug text-[#5a665d]">Look for independent USP or NSF marks, not generic claims.</p>
            </div>
            <div className="absolute top-[42%] right-0 w-[29%] rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_-14px_rgba(29,42,33,0.28)] sm:p-4">
              <span className="flex size-9 items-center justify-center rounded-full border border-[#3f6b47]/40 text-[#3f6b47]">
                <ListChecks className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-[#1d2a21]">How to read a panel</p>
              <ol className="mt-1 space-y-0.5 text-xs text-[#5a665d]">
                <li>1. Serving size</li>
                <li>2. Amount per serving</li>
                <li>3. % Daily Value</li>
              </ol>
            </div>

            {/* Badges */}
            <div className="absolute bottom-0 left-[6%] flex h-[120px] w-[120px] flex-col items-center justify-center bg-[#2c4a33] px-3 text-center text-white shadow-xl [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
              <Leaf className="size-5" aria-hidden="true" />
              <span className="mt-1 text-[11px] font-bold tracking-[0.14em] uppercase">Label first</span>
              <span className="mt-0.5 text-[9px] leading-tight text-emerald-100">Know before you choose</span>
            </div>
            <div className="absolute right-[4%] bottom-0 flex h-[112px] w-[104px] flex-col items-center justify-center bg-[#3f6b47] px-2 text-center text-white shadow-xl [clip-path:polygon(0%_0%,100%_0%,100%_100%,50%_86%,0%_100%)]">
              <Star className="size-3.5 fill-current" aria-hidden="true" />
              <span className="mt-1 font-serif text-sm leading-tight">Our overall pick</span>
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
