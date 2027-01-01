import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { AmazonProductLinks } from "@/components/editorial/amazon-product-links";
import { CATEGORY_PRODUCTS } from "@/lib/editorial/guide-products";
import { CATEGORIES } from "@/lib/editorial/patterns";
import { getGuideSummariesByCategory } from "@/lib/editorial/guide-index";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/categories")({
  head: () =>
    seoHead({
      title: "Supplement Categories: Minerals, Vitamins & Omega-3",
      description:
        "Browse supplement guides by category: minerals, fat-soluble vitamins, omega-3 fatty acids, daily foundations and label literacy, grouped by how their labels work.",
      path: "/categories",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/categories",
          name: "Supplement Categories: Minerals, Vitamins & Omega-3",
          description:
            "Browse supplement guides by category: minerals, fat-soluble vitamins, omega-3 fatty acids, daily foundations and label literacy, grouped by how their labels work.",
          type: "CollectionPage",
        }),
        breadcrumbLd("/categories", [["Categories", "/categories"]]),
      ],
    }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Browse by Topic"
        title={<>Supplement <em>categories.</em></>}
        lead="Each category groups guides by shared label mechanics: how elemental doses are calculated, which carrier forms absorb reliably, and which testing seals matter."
        background={{ src: "/images/botanical-herbs.jpg", alt: "Dried herbs arranged on a natural surface", caption: "Grouped by label mechanics, not by brand" }}
      />

      <section className="py-12">
        <div className="editorial-container space-y-6">
          {CATEGORIES.map((category) => {
            const guides = getGuideSummariesByCategory(category.id);
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800">
                      {category.focusLabel}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-bold text-neutral-900">
                      {category.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {category.description}
                    </p>
                    <div className="mt-5">
                      <AmazonProductLinks
                        asins={CATEGORY_PRODUCTS[category.id]}
                        heading={`${category.name}: labels to compare`}
                      />
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-7">
                    <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Guides in {category.name}
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {guides.map((guide) => (
                        <Link
                          key={guide.slug}
                          to="/guides/$slug"
                          params={{ slug: guide.slug }}
                          className="group flex flex-col justify-between rounded-xl border border-line bg-bg p-4 transition-all hover:border-primary-300 hover:bg-surface"
                        >
                          <div>
                            <div className="text-xs text-neutral-500">{guide.readTime}</div>
                            <div className="mt-1 font-serif text-base font-bold text-neutral-900 group-hover:text-primary-700">
                              {guide.shortTitle}
                            </div>
                            <p className="mt-1.5 line-clamp-2 text-xs text-neutral-600">
                              {guide.summary}
                            </p>
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-700">
                            Read guide
                            <ArrowRight className="size-3" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteShell>
  );
}
