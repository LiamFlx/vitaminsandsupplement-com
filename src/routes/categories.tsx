import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { AmazonPatternButton } from "@/components/editorial/amazon-pattern-button";
import { CATEGORIES } from "@/lib/editorial/patterns";
import { getGuidesByCategory } from "@/lib/editorial/guides";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <SiteShell>
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <div className="editorial-container">
          <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
            Browse by Topic
          </span>
          <h1 className="mt-2 font-serif text-[length:var(--text-fluid-h1)] font-bold text-neutral-900">
            Supplement Categories
          </h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-600">
            Each category groups guides by shared label mechanics—how elemental doses are calculated,
            which carrier forms absorb reliably, and which testing seals matter.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="editorial-container space-y-6">
          {CATEGORIES.map((category) => {
            const guides = getGuidesByCategory(category.id);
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
                      <AmazonPatternButton
                        searchQuery={category.defaultSearchQuery}
                        label={`Search ${category.name} on Amazon`}
                        variant="secondary"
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
