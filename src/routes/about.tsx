import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seoHead({
      title: "About: Independent, Label-First Supplement Guides",
      description:
        "VitaminsandSupplement.com teaches you to read Supplement Facts panels. Funded by Amazon affiliate links, with no sponsored posts, paid placements or free-product reviews.",
      path: "/about",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/about",
          name: "About: Independent, Label-First Supplement Guides",
          description:
            "VitaminsandSupplement.com teaches you to read Supplement Facts panels. Funded by Amazon affiliate links, with no sponsored posts, paid placements or free-product reviews.",
          type: "AboutPage",
        }),
        breadcrumbLd("/about", [["About", "/about"]]),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="About the Site"
        title={<>About {SITE_CONFIG.name}, <em>read what’s inside.</em></>}
        lead="A quiet, label-first reference for people who want to understand what is actually inside a supplement bottle before they buy it."
        background={{ src: "/images/hero-botanical.jpg", alt: "Sunlit botanical leaves in soft focus", caption: "Independent. Evidence-first. No paid rankings." }}
        aside={
          <ul className="glass-panel divide-y divide-neutral-200/80 rounded-3xl border border-white/70 text-neutral-900 shadow-2xl">
            {[
              ["Independent", "We take no paid rankings and no brand placement."],
              ["Evidence-first", "Every claim points back to the label or a named seal."],
              ["Label-first", "Read the bottle before you compare the price."],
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
              exchanges. When you click an outbound shopping button, it opens the
              product&apos;s Amazon page, or an Amazon search where no single product fits, using our
              Amazon Associates tag (
              <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm whitespace-nowrap text-neutral-800">
                {SITE_CONFIG.associatesTag}
              </code>
              ). Read full details in our{" "}
              <Link to="/affiliate-disclosure" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600">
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
                className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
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
