import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShoppingBag,
} from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { getGuideImage } from "@/lib/editorial/guide-images";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { GUIDES, getGuideBySlug, type Guide } from "@/lib/editorial/guides";
import { collectGuideFaqs, getWrittenFaqs } from "@/lib/editorial/guide-faqs";
import { planGuideLinks, type InlineLink } from "@/lib/editorial/guide-links";
import { GUIDE_REVIEWED_ON, GUIDE_SOURCES } from "@/lib/editorial/guide-sources";

const KNOWN_SLUGS = new Set(GUIDES.map((g) => g.slug));

/** A paragraph with at most one contextual link to a related guide. */
function LinkedParagraph({ text, link }: { text: string; link?: InlineLink }) {
  if (!link) return <p>{text}</p>;
  return (
    <p>
      {text.slice(0, link.start)}
      <Link
        to="/guides/$slug"
        params={{ slug: link.slug }}
        className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
      >
        {text.slice(link.start, link.end)}
      </Link>
      {text.slice(link.end)}
    </p>
  );
}
import { SITE_CONFIG } from "@/lib/site-config";
import { GUIDE_AUTHOR, GUIDE_EDITOR, personId, personLd } from "@/lib/editorial/team";
import {
  ORG_ID,
  SITE_URL,
  absoluteUrl,
  breadcrumbLd,
  faqLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";
import { GUIDE_PRODUCTS, PRICES_AS_OF, getLinkedProducts } from "@/lib/editorial/guide-products";

const EXPLORE_LINKS = [
  {
    to: "/categories",
    title: "Browse by goal",
    text: "Find guides and products by the need you have.",
  },
  {
    to: "/comparisons",
    title: "Compare products",
    text: "Side-by-side comparisons of forms and products.",
  },
  {
    to: "/methodology",
    title: "How we review",
    text: "The criteria behind every label check and product pick.",
  },
  {
    to: "/",
    hash: "catalog",
    title: "Product catalog",
    text: "Every product we link to, with price and availability.",
  },
] as const;

/** Article + HowTo (the label checklist) + FAQPage + breadcrumbs for one guide. */
function guideJsonLd(guide: Guide) {
  const path = `/guides/${guide.slug}`;
  const url = absoluteUrl(path);
  const image = getGuideImage(guide.slug);
  const faqs = collectGuideFaqs(guide);
  return [
    organizationLd(),
    websiteLd(),
    personLd(GUIDE_AUTHOR),
    personLd(GUIDE_EDITOR),
    webPageLd({ path, name: guide.title, description: guide.summary }),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.title.slice(0, 110),
      description: guide.summary,
      ...(image ? { image: `${SITE_URL}${image.src}` } : {}),
      dateModified: GUIDE_REVIEWED_ON[guide.slug] ?? SITE_CONFIG.reviewedOn,
      author: { "@id": personId(GUIDE_AUTHOR) },
      editor: { "@id": personId(GUIDE_EDITOR) },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      articleSection: guide.categoryLabel,
      inLanguage: "en-US",
      isAccessibleForFree: true,
      abstract: guide.keyTakeaways.join(" "),
    },
    ...(guide.labelChecklist.length > 0
      ? [
          {
            "@type": "HowTo",
            "@id": `${url}#label-checklist`,
            name: `How to check a ${guide.shortTitle.toLowerCase()} supplement label`,
            description:
              "Verify these items on the Supplement Facts panel before choosing a product.",
            step: guide.labelChecklist.map((text, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              text,
              url: `${url}#label-checklist`,
            })),
          },
        ]
      : []),
    ...(faqs.length > 0 ? [faqLd(path, faqs)] : []),
    breadcrumbLd(path, [
      ["Guides", "/guides"],
      [guide.shortTitle, path],
    ]),
  ];
}

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuideBySlug(params.slug);
    // A real 404 status, not a 200 "soft 404", for unknown guide URLs.
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? seoHead({
          title: loaderData.guide.title,
          description: loaderData.guide.summary,
          path: `/guides/${params.slug}`,
          ogType: "article",
          jsonLd: guideJsonLd(loaderData.guide),
        })
      : seoHead({
          title: "Guide not found",
          description: "We could not find an editorial guide at that address.",
          path: `/guides/${params.slug}`,
          noindex: true,
        }),
  notFoundComponent: GuideNotFound,
  component: GuideDetailPage,
});

function GuideNotFound() {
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

function GuideDetailPage() {
  const { guide } = Route.useLoaderData();

  // Same-category guides first (topic cluster), then the featured guides.
  const relatedGuides = [
    ...GUIDES.filter((g) => g.slug !== guide.slug && g.category === guide.category),
    ...GUIDES.filter((g) => g.slug !== guide.slug && g.category !== guide.category && g.featured),
  ].slice(0, 3);
  const writtenFaqs = getWrittenFaqs(guide.slug);
  const inlineLinks = planGuideLinks(guide, KNOWN_SLUGS);
  const products = getLinkedProducts(GUIDE_PRODUCTS[guide.slug] ?? []);
  const sources = GUIDE_SOURCES[guide.slug] ?? [];
  const reviewedOnIso = GUIDE_REVIEWED_ON[guide.slug] ?? SITE_CONFIG.reviewedOn;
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
        compact
        children={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link
              to="/guides"
              className={`inline-flex min-h-12 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${meta.link}`}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All guides
            </Link>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${meta.text}`}>
              <Clock className="size-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
            <span className={`text-xs font-medium ${meta.text}`}>
              By{" "}
              <Link to="/team" hash={GUIDE_AUTHOR.id} className="font-semibold underline-offset-4 hover:underline">
                {GUIDE_AUTHOR.name}
              </Link>
              {" · "}Edited by{" "}
              <Link to="/team" hash={GUIDE_EDITOR.id} className="font-semibold underline-offset-4 hover:underline">
                {GUIDE_EDITOR.name}
              </Link>
            </span>
            <span className={`text-xs font-medium ${meta.text}`}>
              Reviewed <time dateTime={reviewedOnIso}>{guide.updatedAt}</time>
            </span>
          </div>
        }
      />

      <div className="editorial-container py-12 sm:py-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Section index: sticky on desktop, hidden on phones */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="In this guide" className="sticky top-28">
              <p className="text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">
                In this guide
              </p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {guide.sections.map((section, i) => (
                  <li key={i}>
                    <a
                      href={`#section-${i + 1}`}
                      className="-ml-px flex items-baseline gap-2.5 border-l-2 border-transparent py-2 pl-4 text-sm leading-snug text-neutral-600 transition hover:border-brand-600 hover:text-brand-800"
                    >
                      <span className="w-5 shrink-0 font-semibold text-brand-700 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
                {writtenFaqs.length > 0 && (
                  <li>
                    <a
                      href="#faq"
                      className="-ml-px flex items-baseline gap-2.5 border-l-2 border-transparent py-2 pl-4 text-sm leading-snug text-neutral-600 transition hover:border-brand-600 hover:text-brand-800"
                    >
                      <span className="w-5 shrink-0 font-semibold text-brand-700" aria-hidden="true">?</span>
                      Frequently asked questions
                    </a>
                  </li>
                )}
                {guide.labelChecklist.length > 0 && (
                  <li>
                    <a
                      href="#label-checklist"
                      className="-ml-px flex items-baseline gap-2.5 border-l-2 border-transparent py-2 pl-4 text-sm leading-snug text-neutral-600 transition hover:border-brand-600 hover:text-brand-800"
                    >
                      <span className="w-5 shrink-0 font-semibold text-brand-700" aria-hidden="true">✓</span>
                      Bottle label checklist
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          </aside>

          <article className="min-w-0 lg:col-span-9 xl:col-span-8">
            {/* At a glance: the takeaways, above the body */}
            {guide.keyTakeaways.length > 0 && (
              <div className="rounded-2xl border border-brand-200/80 bg-brand-50/60 p-6 sm:p-8">
                <h2 className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                  At a glance
                </h2>
                <ul className="mt-4 grid gap-x-8 gap-y-4 text-[15px] leading-relaxed text-neutral-800 sm:grid-cols-2">
                  {guide.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 size-4 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guide.sections.map((section, i) => (
              <section
                key={i}
                id={`section-${i + 1}`}
                className="scroll-mt-28 mt-14 border-t border-line pt-12 first:mt-12"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                  Section {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-bold text-neutral-900 sm:text-[2.1rem]">
                  {section.heading}
                </h2>

                {section.paragraphs.length > 0 && (
                  <div className="mt-5 max-w-[68ch] space-y-5 text-[17px] leading-[1.8] text-neutral-700">
                    {section.paragraphs.map((p, pi) => (
                      <LinkedParagraph key={pi} text={p} link={inlineLinks.get(`${i}-${pi}`)} />
                    ))}
                  </div>
                )}

                {section.table && (
                  <>
                    <p className="mt-8 text-xs font-medium text-neutral-500 md:hidden">
                      Swipe sideways to see every column →
                    </p>
                    <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
                      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-line bg-neutral-50 text-xs font-bold tracking-wider text-neutral-600 uppercase">
                            {section.table.headers.map((h, hi) => (
                              <th key={hi} className="whitespace-nowrap px-4 py-3.5 font-bold">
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
                  </>
                )}

                {section.bullets && (
                  <ul className="mt-8 max-w-[68ch] divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
                    {section.bullets.map((b, bi) => (
                      <li
                        key={bi}
                        className="flex items-start gap-3 px-5 py-4 text-[15px] leading-relaxed text-neutral-700"
                      >
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Answer-first FAQ: each answer stands alone (also in FAQPage JSON-LD) */}
            {writtenFaqs.length > 0 && (
              <section
                id="faq"
                className="scroll-mt-28 mt-14 border-t border-line pt-12"
                aria-labelledby="faq-heading"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                  Quick answers
                </p>
                <h2
                  id="faq-heading"
                  className="mt-2 font-serif text-3xl leading-tight font-bold text-neutral-900 sm:text-[2.1rem]"
                >
                  Frequently asked questions
                </h2>
                <div className="mt-6 max-w-[68ch] divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
                  {writtenFaqs.map((faq) => (
                    <div key={faq.question} className="px-5 py-5 sm:px-6">
                      <h3 className="font-serif text-lg leading-snug font-bold text-neutral-900">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Label checklist */}
            <section
              id="label-checklist"
              className="scroll-mt-28 mt-14 overflow-hidden rounded-3xl border border-line bg-surface shadow-sm"
            >
              <div className="border-b border-line bg-neutral-50/70 px-6 py-5 sm:px-8">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">
                  Bottle label checklist
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Verify these items on the Supplement Facts panel before choosing a product.
                </p>
              </div>
              <ol className="divide-y divide-line">
                {guide.labelChecklist.map((item, ii) => (
                  <li
                    key={ii}
                    className="flex items-start gap-4 px-6 py-4 text-[15px] text-neutral-800 sm:px-8"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-800 tabular-nums">
                      {ii + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Contextual calculator link for mineral, fat-soluble vitamin, and omega-3 guides */}
            {(guide.category === "minerals" ||
              guide.category === "fat-soluble-vitamins" ||
              guide.category === "omega-fatty-acids") && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-200 bg-brand-50/70 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-bold tracking-wider text-brand-800 uppercase">
                    Interactive Calculator
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-neutral-900">
                    Run the label math on your own bottle
                  </p>
                  <p className="mt-0.5 text-sm text-neutral-600">
                    Convert IU to mcg, calculate elemental mineral yield, or check EPA + DHA purity.
                  </p>
                </div>
                <Link
                  to="/tools"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Open Label Math Tools
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            )}

            {/* Sources & References (YMYL E-E-A-T) */}
            {sources.length > 0 && (
              <section
                aria-labelledby="sources-heading"
                className="mt-12 rounded-2xl border border-line bg-neutral-50/70 p-6 sm:p-7"
              >
                <h2 id="sources-heading" className="text-xs font-bold tracking-[0.16em] text-neutral-700 uppercase">
                  Sources &amp; Primary References
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {sources.map((src) => (
                    <li key={src.url} className="flex items-start justify-between gap-3">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                      >
                        {src.label}
                      </a>
                      <span className="shrink-0 text-xs text-neutral-500">{src.publisher}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Who wrote and edited this guide (E-E-A-T; matches Article author/editor) */}
            <aside
              aria-label="About the authors"
              className="mt-14 grid gap-4 rounded-3xl border border-line bg-surface p-6 shadow-sm sm:grid-cols-2 sm:p-8"
            >
              {[
                { label: "Written by", member: GUIDE_AUTHOR },
                { label: "Edited by", member: GUIDE_EDITOR },
              ].map(({ label, member }) => (
                <div key={member.id} className="flex items-start gap-4">
                  <img
                    src={member.photo}
                    alt={member.photoAlt}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="size-16 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-brand-700 uppercase">
                      {label}
                    </p>
                    <p className="mt-0.5 font-serif text-lg leading-snug font-bold text-neutral-900">
                      <Link to="/team" hash={member.id} className="hover:text-brand-800 hover:underline underline-offset-4">
                        {member.name}
                      </Link>
                    </p>
                    <p className="text-xs font-medium text-neutral-500">{member.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{member.bio}</p>
                  </div>
                </div>
              ))}
              <p className="text-xs leading-relaxed text-neutral-500 sm:col-span-2">
                Reviewed{" "}
                <time dateTime={SITE_CONFIG.reviewedOn}>{guide.updatedAt}</time>. Educational
                information, not medical advice: see our{" "}
                <Link to="/methodology" className="font-semibold text-brand-700 hover:underline">
                  review method
                </Link>{" "}
                and{" "}
                <Link to="/medical-disclaimer" className="font-semibold text-brand-700 hover:underline">
                  medical disclaimer
                </Link>
                .
              </p>
            </aside>

            {/* Products that match this guide: tagged Amazon links */}
            {products.length > 0 && (
              <section className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                      Products to compare
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-bold text-neutral-900">
                      Check these labels on Amazon
                    </h2>
                  </div>
                </div>
                <ul className="mt-6 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
                  {products.map((p) => (
                    <li
                      key={p.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-50/70 to-neutral-50">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="absolute inset-0 size-full object-contain p-6 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[11px] font-bold tracking-wider text-brand-700 uppercase">
                            {p.brand}
                          </p>
                          <p className="text-base font-extrabold text-neutral-900 num">
                            {p.price !== null ? `$${p.price.toFixed(2)}` : "See Amazon"}
                          </p>
                        </div>
                        <h3 className="mt-2 mb-4 line-clamp-2 min-h-[2.5rem] text-sm leading-snug font-semibold text-neutral-900">
                          {p.title}
                        </h3>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="sponsored noopener noreferrer"
                          className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700"
                        >
                          View on Amazon
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-neutral-500">
                  Prices as of {PRICES_AS_OF}; they can change. As an Amazon Associate we earn from
                  qualifying purchases. Check the label on each product before you buy.
                </p>
              </section>
            )}

            {/* Next steps: on-site catalog, plus an Amazon search only when no product card fits */}
            <div className="mt-10 grid gap-5 md:grid-cols-[repeat(auto-fit,minmax(20rem,1fr))]">
              {guide.internalBuy && (
                <section className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6 sm:p-7">
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                    Shop on this site
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-bold text-neutral-900">
                    {guide.internalBuy.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">
                    {guide.internalBuy.description}
                  </p>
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

              {products.length === 0 && (
                <section className="flex flex-col rounded-3xl border border-brand-200/80 bg-gradient-to-br from-brand-50 to-white p-6 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-brand-800 uppercase">
                    <ShoppingBag className="size-3.5" aria-hidden="true" />
                    Shopping search
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-bold text-neutral-900">
                    {guide.amazonPattern.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">
                    {guide.amazonPattern.description}
                  </p>
                  <div className="mt-auto pt-6">
                    <AmazonPatternButton
                      searchQuery={guide.amazonPattern.searchQuery}
                      label={guide.amazonPattern.buttonLabel}
                    />
                  </div>
                </section>
              )}
            </div>
            {/* Keep exploring: internal links to the rest of the site */}
            <section className="mt-16 border-t border-line pt-12">
              <h2 className="font-serif text-2xl font-bold text-neutral-900">Keep exploring</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {EXPLORE_LINKS.map((link) => (
                  <Link
                    key={link.title}
                    to={link.to}
                    hash={"hash" in link ? link.hash : undefined}
                    className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                  >
                    <span className="font-serif text-lg font-bold text-neutral-900 group-hover:text-brand-700">
                      {link.title}
                    </span>
                    <span className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {link.text}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-brand-700">
                      Open
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Continue reading */}
            <section className="mt-20 border-t border-line pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">Continue reading</h2>
                <Link
                  to="/guides"
                  className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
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
          </article>
        </div>
      </div>
    </SiteShell>
  );
}
