import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ShoppingBag } from "lucide-react";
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
  const background = getGuideImage(guide.slug);
  // The hero is dark over a photo and light without one, so the meta row follows it.
  const meta = background
    ? {
        link: "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20",
        text: "text-white/80",
      }
    : {
        link: "border-brand-200 bg-white text-brand-800 hover:border-brand-400",
        text: "text-neutral-600",
      };

  return (
    <SiteShell>
      <InnerPageHero
        eyebrow={guide.categoryLabel}
        title={guide.title}
        lead={guide.summary}
        background={background}
        maxWidth="max-w-6xl"
        compact
        children={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link
              to="/guides"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${meta.link}`}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All guides
            </Link>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${meta.text}`}>
              <Clock className="size-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
            <span className={`text-xs font-medium ${meta.text}`}>Reviewed {guide.updatedAt}</span>
          </div>
        }
      />

      <div className="editorial-container max-w-6xl py-12 sm:py-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Section index: sticky on desktop, hidden on phones */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="In this guide" className="sticky top-28">
              <p className="text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">In this guide</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {guide.sections.map((section, i) => (
                  <li key={i}>
                    <a
                      href={`#section-${i + 1}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-neutral-600 transition hover:border-brand-600 hover:text-brand-800"
                    >
                      <span className="mr-2 font-semibold text-brand-700 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
                {guide.labelChecklist.length > 0 && (
                  <li>
                    <a
                      href="#label-checklist"
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-neutral-600 transition hover:border-brand-600 hover:text-brand-800"
                    >
                      Bottle label checklist
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          </aside>

          <article className="min-w-0 lg:col-span-9">
            {/* At a glance: the takeaways, above the body */}
            {guide.keyTakeaways.length > 0 && (
              <div className="rounded-2xl border border-brand-200/80 bg-brand-50/60 p-6 sm:p-8">
                <h2 className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">At a glance</h2>
                <ul className="mt-4 grid gap-x-8 gap-y-4 text-[15px] leading-relaxed text-neutral-800 sm:grid-cols-2">
                  {guide.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guide.sections.map((section, i) => (
              <section key={i} id={`section-${i + 1}`} className="scroll-mt-28 mt-14 border-t border-line pt-12 first:mt-12">
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                  Section {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-bold text-neutral-900 sm:text-[2.1rem]">
                  {section.heading}
                </h2>

                {section.paragraphs.length > 0 && (
                  <div className="mt-5 max-w-[68ch] space-y-5 text-[17px] leading-[1.8] text-neutral-700">
                    {section.paragraphs.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                  </div>
                )}

                {section.table && (
                  <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-line bg-neutral-50 text-xs font-bold tracking-wider text-neutral-600 uppercase">
                          {section.table.headers.map((h, hi) => (
                            <th key={hi} className="px-4 py-3.5 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-brand-50/40">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-3.5 align-top leading-relaxed ${ci === 0 ? "font-semibold text-neutral-900" : "text-neutral-700"}`}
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
                  <ul className="mt-8 max-w-[68ch] divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-3 px-5 py-4 text-[15px] leading-relaxed text-neutral-700">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Label checklist */}
            <section
              id="label-checklist"
              className="scroll-mt-28 mt-14 overflow-hidden rounded-3xl border border-line bg-surface shadow-sm"
            >
              <div className="border-b border-line bg-neutral-50/70 px-6 py-5 sm:px-8">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">Bottle label checklist</h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Verify these items on the Supplement Facts panel before choosing a product.
                </p>
              </div>
              <ol className="divide-y divide-line">
                {guide.labelChecklist.map((item, ii) => (
                  <li key={ii} className="flex items-start gap-4 px-6 py-4 text-[15px] text-neutral-800 sm:px-8">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-800 tabular-nums">
                      {ii + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Next steps: on-site catalog and Amazon search, side by side on larger screens */}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {guide.internalBuy && (
                <section className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6 sm:p-7">
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">Shop on this site</span>
                  <h2 className="mt-2 font-serif text-xl font-bold text-neutral-900">{guide.internalBuy.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">{guide.internalBuy.description}</p>
                  <div className="mt-auto pt-6">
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

              <section className="flex flex-col rounded-3xl border border-brand-200/80 bg-gradient-to-br from-brand-50 to-white p-6 sm:p-7">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                  <ShoppingBag className="size-3.5" aria-hidden="true" />
                  Shopping search
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold text-neutral-900">{guide.amazonPattern.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">{guide.amazonPattern.description}</p>
                <div className="mt-auto pt-6">
                  <AmazonPatternButton
                    searchQuery={guide.amazonPattern.searchQuery}
                    label={guide.amazonPattern.buttonLabel}
                  />
                </div>
              </section>
            </div>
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
