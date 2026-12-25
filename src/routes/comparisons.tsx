import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { AmazonProductLinks } from "@/components/editorial/amazon-product-links";
import { MAGNESIUM_COMPARISON_PRODUCTS } from "@/lib/editorial/guide-products";
import { MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/comparisons")({
  head: () =>
    seoHead({
      title: "Magnesium, Vitamin D3 & Omega-3 Form Comparisons",
      description:
        "Side-by-side tables: magnesium glycinate vs. citrate vs. threonate vs. oxide, vitamin D3 alone vs. D3 + K2, and rTG vs. ethyl ester vs. algal omega-3 oil.",
      path: "/comparisons",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/comparisons",
          name: "Magnesium, Vitamin D3 & Omega-3 Form Comparisons",
          description:
            "Side-by-side tables: magnesium glycinate vs. citrate vs. threonate vs. oxide, vitamin D3 alone vs. D3 + K2, and rTG vs. ethyl ester vs. algal omega-3 oil.",
          type: "WebPage",
        }),
        breadcrumbLd("/comparisons", [["Comparisons", "/comparisons"]]),
      ],
    }),
  component: ComparisonsPage,
});

function ComparisonsPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Side-by-Side Reference"
        title={<>Form & label <em>comparisons.</em></>}
        lead="Compare chemical forms, absorption profiles, and label math across the supplements where form choice matters most."
        background={{ src: "/images/sage-waves-bg.jpg", alt: "Soft sage waves" }}
        aside={
          <ul className="glass-panel divide-y divide-neutral-200/80 rounded-3xl border border-white/70 text-neutral-900 shadow-2xl">
            {[
              ["Elemental %", "The mineral's own weight, not the compound's. This is the number that matters."],
              ["Absorption & tolerance", "Chelates and citrates dose differently, so compare the forms first."],
              ["Label traps", "Check the parentheses and Other Ingredients before you compare prices."],
            ].map(([title, body]) => (
              <li key={title} className="flex gap-4 p-6">
                <span className="mt-2.5 size-2 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-serif text-xl font-bold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        }
      />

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
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Read full magnesium comparison
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <p className="mt-5 text-xs font-medium text-neutral-500 md:hidden">Swipe sideways to see every column →</p>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">Magnesium forms compared: elemental magnesium percentage, absorption, digestive tolerance, typical use and relative cost per dose</caption>
              <thead>
                <tr className="border-b border-line bg-neutral-50 text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                  <th className="whitespace-nowrap sticky left-0 z-10 bg-neutral-50 px-5 py-3.5">Form</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Elemental %</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Absorption</th>
                  <th className="whitespace-nowrap px-4 py-3.5">GI Tolerance</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Typical Use</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Cost / Dose</th>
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
          <AmazonProductLinks
            asins={MAGNESIUM_COMPARISON_PRODUCTS}
            heading="One glycinate, one citrate and one L-threonate label to compare"
            className="mt-5 max-w-2xl"
          />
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
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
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
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Read Omega-3 label guide
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <p className="mt-5 text-xs font-medium text-neutral-500 md:hidden">Swipe sideways to see every column →</p>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <caption className="sr-only">Omega-3 oil forms compared: re-esterified triglyceride, ethyl ester and algal oil by absorption, typical EPA + DHA concentration and the key label check</caption>
              <thead>
                <tr className="border-b border-line bg-neutral-50 text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                  <th className="whitespace-nowrap sticky left-0 z-10 bg-neutral-50 px-5 py-3.5">Omega-3 Form</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Absorption</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Typical Concentration</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Key Label Check</th>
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
