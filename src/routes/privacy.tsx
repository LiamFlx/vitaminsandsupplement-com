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

export const Route = createFileRoute("/privacy")({
  head: () =>
    seoHead({
      title: "Privacy Policy",
      description:
        "How VitaminsandSupplement.com handles your data: no accounts or health profiles, label tools that run only in your browser, and how Amazon affiliate links work.",
      path: "/privacy",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/privacy",
          name: "Privacy Policy",
          description:
            "How VitaminsandSupplement.com handles your data: no accounts or health profiles, label tools that run only in your browser, and how Amazon affiliate links work.",
          type: "WebPage",
        }),
        breadcrumbLd("/privacy", [["Privacy policy", "/privacy"]]),
      ],
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Legal"
        title="Privacy Policy"
        maxWidth="max-w-3xl"
        children={<p className="text-sm text-neutral-500">Last reviewed: {SITE_CONFIG.lastReviewed}</p>}
      />
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">

          <p>
            {SITE_CONFIG.name} is designed as a calm, read-first editorial resource. We do not
            require user accounts, logins, or personal health profiles to read guides or use our
            interactive label tools.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">Information we collect</h2>
          <p>
            Interactive tools on this site—such as the Supplement Facts walkthrough and the
            two-question pattern helper—run locally in your browser. We do not store your answers on
            our servers or build personal health profiles.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">Site analytics</h2>
          <p>
            We use Vercel Web Analytics and Speed Insights to count page views and measure how fast
            pages load. They do not use cookies or collect personal information, and visits are
            aggregated rather than tied to an individual.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            Outbound links & Amazon Associates
          </h2>
          <p>
            When you click a paid Amazon search link, you leave {SITE_CONFIG.name} and enter
            Amazon.com, which sets its own cookies and operates under Amazon&apos;s Privacy Notice.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">Contact</h2>
          <p>
            Questions about privacy can be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-primary-700 underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
