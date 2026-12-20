import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { getGuideImage } from "@/lib/editorial/guide-images";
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
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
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
      <InnerPageHero
        eyebrow={guide.categoryLabel}
        title={guide.title}
        lead={guide.summary}
        background={getGuideImage(guide.slug)}
        maxWidth="max-w-6xl"
        compact
        children={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-800 transition hover:border-brand-400 hover:bg-white"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All guides
            </Link>
            <span className="text-xs text-neutral-500">
              {guide.readTime} · Reviewed {guide.updatedAt}
            </span>
          </div>
        }
      />

      <div className="editorial-container max-w-6xl py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Side panel: takeaways and the section index (first on phones) */}
          <aside className="lg:order-2 lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-brand-200/80 bg-brand-50/70 p-6 shadow-sm">
                <h2 className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                  Key takeaways
                </h2>
                <ul className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-neutral-800">
                  {guide.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {guide.sections.length > 1 && (
                <nav
                  aria-label="In this guide"
                  className="hidden rounded-2xl border border-line bg-surface p-6 lg:block"
                >
                  <p className="text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">
                    In this guide
                  </p>
                  <ol className="mt-4 space-y-2.5 text-sm text-neutral-700">
                    {guide.sections.map((section, i) => (
                      <li key={section.heading}>
                        <a
                          href={`#section-${i + 1}`}
                          className="group flex gap-3 rounded-lg transition hover:text-brand-700"
                        >
                          <span className="font-serif font-bold text-brand-600 num">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-snug group-hover:underline">{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </aside>

          <article className="min-w-0 lg:order-1 lg:col-span-8">
            {guide.sections.map((section, i) => (
              <section
                key={section.heading}
                id={`section-${i + 1}`}
                className={`scroll-mt-28 ${i > 0 ? "mt-14 border-t border-line pt-14" : ""}`}
              >
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                  Section {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-bold text-neutral-900 sm:text-[2rem]">
                  {section.heading}
                </h2>
                <div className="mt-6 max-w-prose space-y-5 text-[17px] leading-[1.75] text-neutral-700">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {section.table && (
                  <div className="mt-7 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-line bg-neutral-50 text-xs font-bold tracking-wider text-neutral-600 uppercase">
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3.5 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")} className="hover:bg-brand-50/40">
                            {row.map((cell, ci) => (
                              <td
                                key={`${ci}-${cell}`}
                                className={`px-4 py-3.5 align-top ${ci === 0 ? "font-semibold text-neutral-900" : "text-neutral-700"}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-7 max-w-prose divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 px-5 py-4 text-[15px] leading-relaxed text-neutral-700">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Label checklist */}
            <section className="mt-14 overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
              <div className="border-b border-line bg-neutral-50/70 px-6 py-5 sm:px-8">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">Bottle label checklist</h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Verify these items on the Supplement Facts panel before choosing a product.
                </p>
              </div>
              <ul className="divide-y divide-line">
                {guide.labelChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 px-6 py-4 text-[15px] text-neutral-800 sm:px-8">
                    <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {guide.internalBuy && (
              <section className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
                <span className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                  Shop on this site
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-neutral-900">
                  {guide.internalBuy.title}
                </h2>
                <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-neutral-700">
                  {guide.internalBuy.description}
                </p>
                <div className="mt-6">
                  <Link
                    to="/"
                    hash={guide.internalBuy.hash}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-800 px-6 text-sm font-semibold text-white transition hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
                  >
                    {guide.internalBuy.buttonLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>
            )}

            {/* Amazon search pattern */}
            <section className="mt-10 rounded-3xl border border-brand-200/80 bg-gradient-to-br from-brand-50 to-white p-6 sm:p-8">
              <span className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                Shopping search
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-neutral-900">
                {guide.amazonPattern.title}
              </h2>
              <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-neutral-700">
                {guide.amazonPattern.description}
              </p>
              <div className="mt-6">
                <AmazonPatternButton
                  searchQuery={guide.amazonPattern.searchQuery}
                  label={guide.amazonPattern.buttonLabel}
                />
              </div>
            </section>
          </article>
        </div>

        {/* Continue reading */}
        <section className="mt-20 border-t border-line pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold text-neutral-900">Continue reading</h2>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              All guides
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                to="/guides/$slug"
                params={{ slug: rel.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-brand-700 uppercase">
                    {rel.categoryLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-lg leading-snug font-bold text-neutral-900 group-hover:text-brand-700">
                    {rel.shortTitle}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
