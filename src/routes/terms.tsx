import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/terms")({
  head: () =>
    seoHead({
      title: "Terms of Use",
      description:
        "The terms that govern your use of VitaminsandSupplement.com, its editorial guides, comparisons and affiliate product links.",
      path: "/terms",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/terms",
          name: "Terms of Use",
          description:
            "The terms that govern your use of VitaminsandSupplement.com, its editorial guides, comparisons and affiliate product links.",
          type: "WebPage",
        }),
        breadcrumbLd("/terms", [["Terms of use", "/terms"]]),
      ],
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Legal"
        title="Terms of Use"
        maxWidth="max-w-3xl"
        children={<p className="text-sm text-neutral-500">Last reviewed: {SITE_CONFIG.lastReviewed}</p>}
      />
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">

          <p>
            By accessing {SITE_CONFIG.name}, you agree to these Terms of Use. If you do not agree,
            please discontinue use of the site.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            Educational use & accuracy
          </h2>
          <p>
            All articles, tables, and interactive tools are provided &ldquo;as is&rdquo; for
            informational purposes. While we carefully review label conventions and reference
            values, supplement formulations and third-party certifications can change at any time.
            Always verify the physical or current Supplement Facts label on the retailer&apos;s
            page before purchasing.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">Third-party sites</h2>
          <p>
            Outbound shopping links direct you to Amazon.com or external verification directories.
            We are not responsible for the availability, pricing, fulfillment, or policies of
            third-party websites.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">Intellectual property</h2>
          <p>
            Original editorial text, structure, and interactive components on {SITE_CONFIG.name} may
            not be republished in bulk without permission.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
