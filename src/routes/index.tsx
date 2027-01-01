import { useSpotlight } from "@/components/editorial/use-spotlight";
import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { HomeHero } from "@/components/editorial/home-hero";
import { TrustStrip } from "@/components/editorial/trust-strip";
import { CatalogSection } from "@/components/editorial/catalog-section";
import { FeaturedRecommendations } from "@/components/editorial/featured-recommendations";
import { BestSellerSpotlights } from "@/components/editorial/best-seller-spotlights";
import { SupplementFactsExplorer } from "@/components/editorial/supplement-facts-explorer";
import { DecisionHelper } from "@/components/editorial/decision-helper";
import { AmazonProductLinks } from "@/components/editorial/amazon-product-links";
import { MAGNESIUM_COMPARISON_PRODUCTS } from "@/lib/editorial/guide-products";
import { GUIDE_INDEX, getFeaturedGuideSummaries } from "@/lib/editorial/guide-index";
import { getGuideImage } from "@/lib/editorial/guide-images";
import { MAGNESIUM_COMPARISON } from "@/lib/editorial/patterns";
import { HOME_FAQS } from "@/lib/editorial/site-faqs";
import {
  breadcrumbLd,
  faqLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";


const HOME_TITLE = "VitaminsandSupplement.com: Read Supplement Labels Before You Buy";
const HOME_DESCRIPTION =
  "Independent guides to reading supplement labels: compare magnesium, D3, and omega-3 forms, elemental doses, and Supplement Facts panels. No paid rankings.";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = seoHead({
      title: HOME_TITLE,
      exactTitle: true,
      description: HOME_DESCRIPTION,
      path: "/",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({ path: "/", name: HOME_TITLE, description: HOME_DESCRIPTION }),
        breadcrumbLd("/", []),
        faqLd("/", HOME_FAQS),
      ],
    });
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: "preload",
          as: "image",
          href: "/images/hero-amber-display.jpg",
          imageSrcSet:
            "/images/hero-amber-display-1024.jpg 1024w, /images/hero-amber-display.jpg 1672w",
          imageSizes: "100vw",
        },
      ],
    };
  },
  component: HomePage,
});

const FOUR_PART_METHOD = [
  {
    step: "01",
    title: "Identify the chemical form",
    body: "Look inside the parentheses next to each nutrient. Bisglycinate, cholecalciferol, and re-esterified triglycerides behave very differently from oxide, D2, or ethyl esters.",
  },
  {
    step: "02",
    title: "Check elemental or active yield",
    body: "Ignore headline compound weights on the front label. Verify elemental magnesium, EPA + DHA sums, or mcg-to-IU conversions per actual serving.",
  },
  {
    step: "03",
    title: "Scan for blends & fillers",
    body: "Watch out for 'buffered' minerals, proprietary blends that hide individual weights, and unnecessary synthetic dyes in Other Ingredients.",
  },
  {
    step: "04",
    title: "Verify third-party testing",
    body: "Look for independent seals—USP Verified, NSF Certified, Informed Choice, or IFOS—rather than generic 'GMP' or 'Lab Tested' marketing badges.",
  },
];

function HomePage() {
  const spot = useSpotlight();
  const featuredGuides = getFeaturedGuideSummaries();

  return (
    <SiteShell>
      {/* 1. Hero: mockup composition with the site's nav in the header above */}
      <HomeHero />

      {/* 1b. Trust strip: site-derived figures, no invented testimonials */}
      <TrustStrip />

      {/* 2. Two-Question Pattern Helper: fast interactive match to Amazon bottles */}
      <section className="relative overflow-hidden border-t border-neutral-200 bg-neutral-50 section-y">
        <img
          src="/images/sage-waves-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="editorial-container relative z-10">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="eyebrow">
              30-Second Finder
            </span>
            <h2 className="section-title">
              Find the right form in 2 taps
            </h2>
            <p className="section-lede">
              Pick your goal and what matters most—we&apos;ll show you what to look for on the label.
            </p>
          </div>
          <DecisionHelper />
        </div>
      </section>

      {/* 3. Featured Recommendations (8 curated cards) */}
      <FeaturedRecommendations />

      {/* 4. Interactive Sample Supplement Facts Panel */}
      <section id="facts-explorer" className="border-t border-neutral-200 bg-white section-y">
        <div className="editorial-container">
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow">
              Label walkthrough
            </span>
            <h2 className="section-title">
              How to read a Supplement Facts label
            </h2>
            <p className="section-lede">
              Three quick checks on every bottle. Tap a step or click any highlighted line on the
              label.
            </p>
          </div>
          <SupplementFactsExplorer />
        </div>
      </section>

      {/* 5. Magnesium Comparison Table + direct Amazon comparison links */}
      <section className="border-t border-neutral-200 bg-neutral-50 section-y">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">
                Quick Reference
              </span>
              <h2 className="section-title">
                Magnesium Forms at a Glance
              </h2>
              <p className="section-lede">
                How the five common magnesium forms compare on elemental density, gut tolerance, and
                what to check on the bottle.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/tools"
                className="inline-flex min-h-12 items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
              >
                Elemental dose calculator
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/comparisons"
                className="inline-flex min-h-12 items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
              >
                All comparisons
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-[var(--shadow-sm)]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">Magnesium forms at a glance: elemental magnesium percentage, absorption, digestive tolerance, typical use and what to check on the label</caption>
              <thead>
                <tr className="border-b border-neutral-200 bg-brand-50 text-xs font-bold tracking-wider whitespace-nowrap text-brand-900 uppercase">
                  <th className="whitespace-nowrap sticky left-0 z-10 bg-brand-50 px-5 py-3.5">Form</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Elemental %</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Absorption</th>
                  <th className="whitespace-nowrap px-4 py-3.5">GI Tolerance</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Typical Use</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Label Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {MAGNESIUM_COMPARISON.map((row) => (
                  <tr key={row.form} className="transition-colors hover:bg-brand-50/40">
                    <td className="sticky left-0 z-10 bg-surface px-5 py-3.5 font-bold text-neutral-900">{row.form}</td>
                    <td className="px-4 py-3.5 text-neutral-700 num">{row.elementalPct}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.absorption}</td>
                    <td className="px-4 py-3.5 text-neutral-700">{row.giTolerance}</td>
                    <td className="px-4 py-3.5 text-neutral-600">{row.typicalUse}</td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-brand-700">
                      {row.labelNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <AmazonProductLinks
            asins={MAGNESIUM_COMPARISON_PRODUCTS}
            heading="Compare glycinate, citrate, and L-threonate bottles on Amazon"
            className="mt-6 max-w-2xl"
          />
        </div>
      </section>

      {/* 6. Interactive Amazon Product Catalog */}
      <CatalogSection />

      {/* 7. Featured Label & Form Guides */}
      <section className="border-t border-neutral-200 bg-white section-y">
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">
                Editorial Library
              </span>
              <h2 className="section-title">
                Featured Label &amp; Form Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              View all {GUIDE_INDEX.length} guides
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide, index) => (
              <Link
                key={guide.slug}
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                {...spot}
                className={`group card-hover spotlight relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50/60 p-4 shadow-[var(--shadow-xs)] hover:border-brand-200 hover:bg-white sm:p-5 lg:p-6${index === 0 ? " sm:col-span-2 lg:col-span-2" : ""}`}
              >
                {getGuideImage(guide.slug) && (
                  <div className={`mb-5 overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 ${index === 0 ? "aspect-[16/10] sm:aspect-[2/1]" : index === 1 ? "aspect-[16/10] lg:aspect-auto lg:min-h-[13rem] lg:flex-1" : "aspect-[16/10]"}`}>
                    <img
                      src={getGuideImage(guide.slug)?.src}
                      alt={getGuideImage(guide.slug)?.alt ?? ""}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-semibold text-brand-800">
                      {guide.categoryLabel}
                    </span>
                    <span className="text-neutral-500">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-neutral-900 group-hover:text-brand-600">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
                </div>
                <div className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-brand-600">
                  Read guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Best-seller spotlights: links to the iHerb and Solgar best-seller pages */}
      <BestSellerSpotlights />

      {/* 9. The Four-Part Method with Botanical Herbs Accent */}
      <section className="relative overflow-hidden border-y border-neutral-200 bg-neutral-50 section-y">
        <img
          src="/images/botanical-herbs.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="editorial-container relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">
                How We Evaluate Labels
              </span>
              <h2 className="section-title">
                The Four-Part Method
              </h2>
              <p className="section-lede">
                Run any bottle through these four checks in under a minute before comparing price.
              </p>
            </div>
            <Link
              to="/methodology"
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              Read full methodology
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PART_METHOD.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-neutral-200/90 bg-white/90 p-6 shadow-[var(--shadow-sm)] backdrop-blur-sm"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-900 text-xs font-extrabold text-white num">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick answers: answer-first FAQ (also FAQPage JSON-LD) */}
      <section id="faq" className="border-t border-neutral-200 bg-white section-y" aria-labelledby="home-faq-title">
        <div className="editorial-container">
          <div className="max-w-2xl">
            <span className="eyebrow">Quick answers</span>
            <h2 id="home-faq-title" className="section-title">
              Supplement label questions, answered
            </h2>
            <p className="section-lede">
              Short, direct answers to the questions we get most. Each one links to the full guide.
            </p>
            <p className="mt-4 rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-sm leading-relaxed text-neutral-700">
              <strong className="text-brand-900">About this reference:</strong>{" "}
              VitaminsandSupplement.com is an independent, non-sponsored supplement label guide
              built for everyday buyers. It compares chemical forms, elemental mineral yields, IU-to-mcg
              conversions, and third-party testing seals (USP, NSF, IFOS) so you can verify any
              Supplement Facts panel before buying.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {HOME_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50/60 p-6"
              >
                <h3 className="font-serif text-lg leading-snug font-bold text-neutral-900">
                  {faq.question}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-neutral-700">{faq.answer}</p>
                {faq.guide ? (
                  <Link
                    to="/guides/$slug"
                    params={{ slug: faq.guide.slug }}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {faq.guide.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to="/affiliate-disclosure"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Read our affiliate disclosure
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion & Tools CTA */}
      <section className="border-t border-neutral-200 bg-brand-900 py-14 text-white">
        <div className="editorial-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Ready to check a bottle?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100">
              Run your own Supplement Facts math with our free calculators, or compare our vetted
              Amazon picks by chemical form and third-party testing seal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#recommendations"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-brand-900 shadow-sm transition hover:bg-brand-50"
            >
              Compare Verified Bottles
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <Link
              to="/tools"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Open Label Math Tools
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
