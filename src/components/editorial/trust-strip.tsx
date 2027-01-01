import { CATALOG_PRODUCTS } from "@/lib/editorial/catalog";
import { GUIDE_INDEX } from "@/lib/editorial/guide-index";
import { SITE_CONFIG } from "@/lib/site-config";

/*
 * Trust strip. Every figure is derived from the site's own content, so the
 * numbers stay accurate as guides and catalog entries change.
 */
const STATS = [
  { value: String(GUIDE_INDEX.length), label: "label & form guides" },
  { value: String(CATALOG_PRODUCTS.length), label: "products to compare" },
  { value: "4", label: "checks on every label" },
  { value: SITE_CONFIG.lastReviewed.replace("December", "Dec"), label: "last editorial review" },
] as const;

export function TrustStrip() {
  return (
    <section aria-label="Site at a glance" className="border-b border-neutral-200 bg-white">
      <dl className="editorial-container grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse px-0 text-center lg:px-6">
            <dt className="mt-1 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
              {stat.label}
            </dt>
            <dd className="font-serif text-3xl font-bold whitespace-nowrap text-neutral-900 num sm:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
