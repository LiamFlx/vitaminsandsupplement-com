import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/affiliate-disclosure")({
  component: AffiliateDisclosurePage,
});

function AffiliateDisclosurePage() {
  return (
    <SiteShell>
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <header className="border-b border-line pb-6">
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Disclosure
            </span>
            <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
              Affiliate Disclosure
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Last reviewed: {SITE_CONFIG.lastReviewed}
            </p>
          </header>

          <p>
            {SITE_CONFIG.name} participates in the Amazon Services LLC Associates Program, an
            affiliate advertising program designed to provide a means for sites to earn advertising
            fees by advertising and linking to Amazon.com.
          </p>

          <div className="rounded-xl border border-primary-200 bg-primary-50/50 p-5 text-sm text-neutral-800">
            <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
          </div>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            How our shopping links work
          </h2>
          <p>
            Unlike traditional review sites that rank specific brands for commission, shopping
            buttons on {SITE_CONFIG.name} link to Amazon search queries built around chemical
            forms, dosing patterns, and third-party testing criteria (using the Associates tag{" "}
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm text-neutral-800">
              {SITE_CONFIG.associatesTag}
            </code>
            ). You pay the exact same price on Amazon whether you use our link or navigate directly.
          </p>

          <h2 className="font-serif text-xl font-bold text-neutral-900">
            Editorial independence
          </h2>
          <p>
            No supplement manufacturer pays to be mentioned, featured, or linked on this site. Our
            editorial guidance is based on label transparency, chemical form science, and
            independent testing standards.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
