import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteShell>
      <article className="py-12 sm:py-16">
        <div className="editorial-container max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <header className="border-b border-line pb-6">
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Legal
            </span>
            <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Last reviewed: {SITE_CONFIG.lastReviewed}
            </p>
          </header>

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
