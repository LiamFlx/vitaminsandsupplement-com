import { useSpotlight } from "@/components/editorial/use-spotlight";
import { useState } from "react";
import { GlidePill } from "@/components/motion/glide-pill";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { GUIDES, type CategoryId } from "@/lib/editorial/guides";
import { getGuideImage } from "@/lib/editorial/guide-images";
import { CATEGORIES } from "@/lib/editorial/patterns";
import {
  breadcrumbLd,
  itemListLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/guides/")({
  head: () =>
    seoHead({
      title: `${GUIDES.length} Supplement Label Guides: Forms, Doses & Testing`,
      description:
        "Practical guides to chemical forms, elemental dosing, Supplement Facts panels and third-party testing for magnesium, vitamin D3, omega-3, multivitamins and more.",
      path: "/guides",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/guides",
          name: `${GUIDES.length} Supplement Label Guides: Forms, Doses & Testing`,
          description:
            "Practical guides to chemical forms, elemental dosing, Supplement Facts panels and third-party testing for magnesium, vitamin D3, omega-3, multivitamins and more.",
          type: "CollectionPage",
        }),
        breadcrumbLd("/guides", [["Guides", "/guides"]]),
        itemListLd(
          "/guides",
          "Supplement and label guides",
          GUIDES.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
        ),
      ],
    }),
  component: GuidesIndexPage,
});

function GuidesIndexPage() {
  const spot = useSpotlight();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");

  const filteredGuides =
    selectedCategory === "all" ? GUIDES : GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Editorial Library"
        title={
          <>
            Supplement & <em>label guides.</em>
          </>
        }
        lead={`${GUIDES.length} practical guides covering chemical forms, elemental dosing, Supplement Facts literacy, and independent third-party testing.`}
        background={{
          src: "/images/capsules-botanical.jpg",
          alt: "Supplement capsules on natural stone",
          caption: `${GUIDES.length} guides, one habit: read the label`,
        }}
      >
        <div className="mt-7 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`relative inline-flex min-h-12 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
              selectedCategory === "all"
                ? "text-white"
                : "border border-line bg-bg text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {selectedCategory === "all" && (
              <GlidePill layoutId="guides-filter-pill" className="bg-primary-700" />
            )}
            <span className="relative">All Guides ({GUIDES.length})</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={selectedCategory === cat.id}
              className={`relative inline-flex min-h-12 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? "text-white"
                  : "border border-line bg-bg text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {selectedCategory === cat.id && (
                <GlidePill layoutId="guides-filter-pill" className="bg-primary-700" />
              )}
              <span className="relative">{cat.name}</span>
            </button>
          ))}
        </div>
      </InnerPageHero>

      <section className="border-t border-neutral-200 bg-white section-y-sm">
        <div className="editorial-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="eyebrow">
                {selectedCategory === "all"
                  ? "All guides"
                  : CATEGORIES.find((c) => c.id === selectedCategory)?.name}
              </span>
              <h2 className="section-title">
                {filteredGuides.length} {filteredGuides.length === 1 ? "guide" : "guides"}
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              Each guide ends with a label checklist and a shopping search.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGuides.map((guide, index) => {
              const image = getGuideImage(guide.slug);
              const lead = index === 0 && filteredGuides.length > 2;
              return (
                <Link
                  key={guide.slug}
                  to="/guides/$slug"
                  params={{ slug: guide.slug }}
                  {...spot}
                  className={`group card-hover spotlight relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50/60 p-4 shadow-[var(--shadow-xs)] hover:border-brand-200 hover:bg-white sm:p-5 lg:p-6 ${lead ? "sm:col-span-2 lg:col-span-2" : ""}`}
                >
                  {image && (
                    <div
                      className={`mb-5 overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 ${lead ? "aspect-[16/10] sm:aspect-[2/1]" : index === 1 && filteredGuides.length > 2 ? "aspect-[16/10] lg:aspect-auto lg:min-h-[13rem] lg:flex-1" : "aspect-[16/10]"}`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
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
                    <h3 className="mt-3 font-serif text-xl font-bold text-neutral-900 transition-colors group-hover:text-brand-700">
                      {guide.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
                  </div>
                  <div className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-bold text-brand-600">
                    Read guide
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
