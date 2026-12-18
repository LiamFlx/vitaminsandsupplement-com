import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteShell>
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <header className="border-b border-line pb-6">
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Legal
            </span>
            <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
              Terms of Use
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Last reviewed: {SITE_CONFIG.lastReviewed}
            </p>
          </header>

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
