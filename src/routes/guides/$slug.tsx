import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { GUIDES, getGuideBySlug } from "@/lib/editorial/guides";

export const Route = createFileRoute("/guides/$slug")({
  component: GuideDetailPage,
});

function GuideDetailPage() {
  const { slug } = Route.useParams();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <SiteShell>
        <div className="editorial-container py-20 text-center">
          <h1 className="font-serif text-3xl font-bold text-neutral-900">Guide not found</h1>
          <p className="mt-3 text-sm text-neutral-600">
            We could not find an editorial guide at that address.
          </p>
          <Link
            to="/guides"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <ArrowLeft className="size-4" />
            Back to all guides
          </Link>
        </div>
      </SiteShell>
    );
  }

  const relatedGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <SiteShell>
      <article className="py-10 sm:py-14">
        <div className="editorial-container max-w-4xl">
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 hover:text-primary-800"
          >
            <ArrowLeft className="size-3.5" />
            All guides
          </Link>

          <header className="mt-5 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
              <span className="rounded-full bg-primary-50 px-3 py-1 font-semibold text-primary-800">
                {guide.categoryLabel}
              </span>
              <span>{guide.readTime}</span>
              <span>·</span>
              <span>Reviewed {guide.updatedAt}</span>
            </div>
            <h1 className="mt-4 font-serif text-[length:var(--text-fluid-h1)] leading-tight font-bold text-neutral-900">
              {guide.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">{guide.summary}</p>
          </header>

          {/* Key Takeaways */}
          <div className="mt-8 rounded-2xl border border-primary-200 bg-primary-50/50 p-6">
            <h2 className="text-xs font-semibold tracking-wider text-primary-800 uppercase">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-neutral-800">
              {guide.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="mt-10 space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-bold text-neutral-900">
                  {section.heading}
                </h2>
                <div className="measure mt-3 space-y-4 text-base leading-relaxed text-neutral-700">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-neutral-700">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                    <Info className="mt-0.5 size-4.5 shrink-0 text-amber-700" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">{section.callout.title}</div>
                      <p className="mt-1 leading-relaxed text-amber-900">{section.callout.body}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Label Checklist */}
          <section className="mt-12 rounded-2xl border border-line bg-surface p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-neutral-900">
              Bottle Label Checklist
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Verify these items on the Supplement Facts panel before choosing a product:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-800">
              {guide.labelChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Amazon Pattern Card */}
          <section className="mt-8 rounded-2xl border border-primary-200 bg-primary-50/40 p-6">
            <span className="text-xs font-semibold tracking-wider text-primary-800 uppercase">
              Amazon-Ready Search Pattern
            </span>
            <h2 className="mt-1 font-serif text-xl font-bold text-neutral-900">
              {guide.amazonPattern.title}
            </h2>
            <p className="mt-2 text-sm text-neutral-700">{guide.amazonPattern.description}</p>
            <div className="mt-5">
              <AmazonPatternButton
                searchQuery={guide.amazonPattern.searchQuery}
                label={guide.amazonPattern.buttonLabel}
              />
            </div>
          </section>

          {/* Related Guides */}
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="font-serif text-2xl font-bold text-neutral-900">Continue Reading</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to="/guides/$slug"
                  params={{ slug: rel.slug }}
                  className="group rounded-xl border border-line bg-surface p-4 transition-all hover:border-primary-300"
                >
                  <span className="text-[11px] font-semibold text-primary-700">
                    {rel.categoryLabel}
                  </span>
                  <h3 className="mt-1 font-serif text-base font-bold text-neutral-900 group-hover:text-primary-700">
                    {rel.shortTitle}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-700">
                    Read
                    <ArrowRight className="size-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
