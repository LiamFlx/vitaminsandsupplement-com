import { useSpotlight } from "@/components/editorial/use-spotlight";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import { GUIDES, type CategoryId } from "@/lib/editorial/guides";
import { CATEGORIES } from "@/lib/editorial/patterns";

export const Route = createFileRoute("/guides/")({
  component: GuidesIndexPage,
});

function GuidesIndexPage() {
  const spot = useSpotlight();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");

  const filteredGuides =
    selectedCategory === "all"
      ? GUIDES
      : GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Editorial Library"
        title={<>Supplement & <em>label guides.</em></>}
        lead={`${GUIDES.length} practical guides covering chemical forms, elemental dosing, Supplement Facts literacy, and independent third-party testing.`}
        background={{ src: "/images/capsules-botanical.jpg", alt: "Supplement capsules on natural stone", caption: `${GUIDES.length} guides, one habit: read the label` }}
      >
        <div className="mt-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === "all"
                    ? "bg-primary-600 text-white"
                    : "border border-line bg-bg text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                All Guides ({GUIDES.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={selectedCategory === cat.id}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-primary-600 text-white"
                      : "border border-line bg-bg text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
      </InnerPageHero>


      <section className="py-12">
        <div className="editorial-container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGuides.map((guide) => (
            <Link
              key={guide.slug}
              to="/guides/$slug"
              params={{ slug: guide.slug }}
              {...spot}
              className="group spotlight relative overflow-hidden flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-semibold text-primary-700">{guide.categoryLabel}</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="mt-2.5 font-serif text-xl font-bold text-neutral-900 group-hover:text-primary-700">
                  {guide.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{guide.summary}</p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700">
                Read guide
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
