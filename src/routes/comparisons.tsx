import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";

export const Route = createFileRoute("/comparisons")({
  component: ComparisonsPage,
});

function ComparisonsPage() {
  return (
    <SiteShell>
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <div className="editorial-container">
          <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
            Side-by-Side Reference
          </span>
          <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
            Form & Label Comparisons
          </h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-600">
            Compare chemical forms, absorption profiles, and label math across the supplements where
            form choice matters most.
          </p>
        </div>
      </section>

      <div className="editorial-container space-y-14 py-12">
        {/* 1. Magnesium Forms */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-neutral-900">
                1. Magnesium Forms: Glycinate vs. Citrate vs. Threonate vs. Oxide
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Comparing elemental density, gut tolerance, and label traps.
              </p>
            </div>
            <Link
              to="/guides/$slug"
              params={{ slug: "glycinate-vs-citrate-vs-threonate" }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 hover:text-primary-800"
            >
              Read full magnesium comparison
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-neutral-50 text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                  <th className="sticky left-0 z-10 bg-neutral-50 px-5 py-3.5">Form</th>
                  <th className="px-4 py-3.5">Elemental %</th>
                  <th className="px-4 py-3.5">Absorption</th>
                  <th className="px-4 py-3.5">GI Tolerance</th>
                  <th className="px-4 py-3.5">Typical Use</th>
                  <th className="px-4 py-3.5">Cost / Dose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MAGNESIUM_COMPARISON.map((row) => (
                  <tr key={row.form} className="hover:bg-neutral-50/70">
                    <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-semibold text-neutral-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-neutral-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-neutral-600">{row.typicalUse}</td>
                    <td className="px-4 py-3.5 font-semibold text-neutral-800">{row.costPerDose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4">
            <AmazonPatternButton
              searchQuery="magnesium glycinate unbuffered third party tested"
              label="Search unbuffered Magnesium Glycinate on Amazon"
              variant="secondary"
            />
          </div>
        </section>

        {/* 2. Vitamin D3 vs D3 + K2 */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-neutral-900">
                2. Vitamin D3 Alone vs. Vitamin D3 + K2 (MK-7)
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                When standalone D3 is enough, and when adding MK-7 makes sense.
              </p>
            </div>
            <Link
              to="/guides/$slug"
              params={{ slug: "vitamin-d3-with-k2" }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 hover:text-primary-800"
            >
              Read D3 + K2 guide
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-neutral-900">
                Standalone Vitamin D3 (25–50 mcg / 1,000–2,000 IU)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Best when you want simple maintenance and already eat K-rich foods.</li>
                <li>• Safer default if you take anticoagulant medications (like warfarin).</li>
                <li>• Lower cost per serving; widely available with USP verification.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-neutral-900">
                Vitamin D3 + K2 (All-Trans MK-7, 90–120 mcg)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Useful when dietary K2 (fermented foods, aged cheese) is low.</li>
                <li>• Often paired with higher repletion D3 doses under lab guidance.</li>
                <li>• Check that K2 is specified as all-trans MK-7, not generic Vitamin K.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Omega-3 Forms */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-neutral-900">
                3. Omega-3 Forms: rTG Fish Oil vs. Ethyl Ester vs. Algal Oil
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Understanding absorption, concentration, and plant-based alternatives.
              </p>
            </div>
            <Link
              to="/guides/$slug"
              params={{ slug: "omega-3-labels" }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 hover:text-primary-800"
            >
              Read Omega-3 label guide
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-neutral-50 text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                  <th className="sticky left-0 z-10 bg-neutral-50 px-5 py-3.5">Omega-3 Form</th>
                  <th className="px-4 py-3.5">Absorption</th>
                  <th className="px-4 py-3.5">Typical Concentration</th>
                  <th className="px-4 py-3.5">Key Label Check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-semibold text-neutral-900">
                    Re-esterified Triglyceride (rTG)
                  </td>
                  <td className="px-4 py-3.5 text-neutral-700">High, even with light meals</td>
                  <td className="px-4 py-3.5 text-neutral-700">60–85% EPA + DHA</td>
                  <td className="px-4 py-3.5 text-neutral-600">Look for IFOS 5-star & rTG</td>
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-semibold text-neutral-900">Ethyl Ester (EE)</td>
                  <td className="px-4 py-3.5 text-neutral-700">Best taken with a fatty meal</td>
                  <td className="px-4 py-3.5 text-neutral-700">50–70% EPA + DHA</td>
                  <td className="px-4 py-3.5 text-neutral-600">More affordable concentrated oil</td>
                </tr>
                <tr>
                  <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-semibold text-neutral-900">Algal Oil (Vegan)</td>
                  <td className="px-4 py-3.5 text-neutral-700">High (natural triglyceride)</td>
                  <td className="px-4 py-3.5 text-neutral-700">Rich in DHA (+ some EPA)</td>
                  <td className="px-4 py-3.5 text-neutral-600">Check both EPA and DHA lines</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
