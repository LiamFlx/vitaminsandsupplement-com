import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";

export const Route = createFileRoute("/methodology")({
  component: MethodologyPage,
});

const METHOD_STEPS = [
  {
    number: "01",
    title: "Chemical form before brand name",
    detail:
      "Two bottles can both say 'Magnesium 400 mg' on the front while one uses poorly soluble magnesium oxide and the other uses chelated magnesium bisglycinate. We always evaluate the exact compound in parentheses first.",
  },
  {
    number: "02",
    title: "Elemental & active dose math",
    detail:
      "Compound weight is not active dose. We calculate elemental mineral yield, add EPA + DHA separately from total fish oil, and convert Vitamin D mcg to IU so readers compare like with like.",
  },
  {
    number: "03",
    title: "Zero proprietary blends or filler traps",
    detail:
      "We flag 'buffered' mineral blends, proprietary herbal mixes that obscure individual weights, and unnecessary megadoses (such as 5,000%+ biotin that can distort clinical lab tests).",
  },
  {
    number: "04",
    title: "Independent third-party verification",
    detail:
      "Because supplements do not undergo pre-market FDA approval for potency or purity, we prioritize patterns verified by USP, NSF Certified, Informed Choice, or IFOS over self-awarded 'Lab Tested' badges.",
  },
];

function MethodologyPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Editorial Standards"
        title={<>Our four-part <em>evaluation method.</em></>}
        lead={'VitaminsandSupplement.com exists to replace confusing "Best of 2026" listicles with transparent label literacy. Here is how every guide and pattern card is built.'}
        background={{ src: "/images/hero-botanical.jpg", alt: "Sunlit botanical leaves in soft focus", caption: "Start with the label, then the price", position: "center 40%" }}
        aside={
          <ol className="glass-panel divide-y divide-neutral-200/80 rounded-3xl border border-white/70 text-neutral-900 shadow-2xl">
            {METHOD_STEPS.map((step) => (
              <li key={step.number} className="flex gap-4 p-5">
                <span className="font-serif text-2xl font-bold text-brand-600">{step.number}</span>
                <div>
                  <p className="font-serif text-lg font-bold">{step.title}</p>
                </div>
              </li>
            ))}
          </ol>
        }
      />

      <section className="py-12">
        <div className="editorial-container max-w-4xl space-y-6">
          {METHOD_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-2xl font-bold text-primary-600 num">
                  {step.number}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-neutral-900">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{step.detail}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-6 sm:p-7">
            <h2 className="font-serif text-xl font-bold text-neutral-900">
              Why we link to Amazon search patterns instead of fake brand rankings
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              Supplement inventory, batch testing, and pricing change constantly. Rather than
              locking you into a single sponsored brand, our shopping buttons build a targeted Amazon
              search around the exact chemical form and verification standard—so you can inspect
              current Supplement Facts photos yourself.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary-600" aria-hidden="true" />
                <span>No brand pays for placement or favorable coverage.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary-600" aria-hidden="true" />
                <span>All outbound shopping links are clearly labeled as paid Amazon searches.</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                to="/guides/$slug"
                params={{ slug: "how-to-read-supplement-facts" }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
              >
                Practice on our Supplement Facts guide
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
