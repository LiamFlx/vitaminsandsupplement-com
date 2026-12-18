import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <div className="editorial-container max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
            About the Site
          </span>
          <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
            About {SITE_CONFIG.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            A quiet, label-first reference for people who want to understand what is actually inside
            a supplement bottle before they buy it.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="editorial-container max-w-3xl space-y-8 text-base leading-relaxed text-neutral-700">
          <div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">
              Why this guide exists
            </h2>
            <p className="mt-3">
              Shopping for basic vitamins and minerals has become unnecessarily noisy. Front labels
              highlight oversized compound weights, proprietary blends obscure actual doses, and
              search results are dominated by affiliate "Top 10" lists ranked by commission rate
              rather than formulation quality.
            </p>
            <p className="mt-3">
              VitaminsandSupplement.com takes the opposite approach: we teach you how to read the
              Supplement Facts panel, distinguish chemical forms (like magnesium bisglycinate vs.
              oxide, or rTG fish oil vs. ethyl ester), and recognize independent testing seals.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">
              How the site is funded
            </h2>
            <p className="mt-3">
              We do not accept sponsored posts, paid brand placements, or free-product review
              exchanges. When you click an outbound shopping button, it opens an Amazon search
              filtered to the product pattern described in the guide, using our Amazon Associates
              tag (
              <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm text-neutral-800">
                {SITE_CONFIG.associatesTag}
              </code>
              ). Read full details in our{" "}
              <Link to="/affiliate-disclosure" className="font-semibold text-primary-700 underline">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">Contact & Corrections</h2>
            <p className="mt-3">
              If you spot a math error, outdated reference value, or broken label note, please
              write to{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-primary-700 underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
