import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IHERB_BEST_SELLERS, SOLGAR_BEST_SELLERS, type BestSeller } from "@/lib/editorial/best-sellers";
import { AMAZON_SNAPSHOT } from "@/lib/editorial/amazon-snapshot.generated";
import { RevealImage } from "./reveal-image";

interface SpotlightConfig {
  to: "/iherb-best-sellers" | "/solgar-best-sellers";
  eyebrow: string;
  title: string;
  body: string;
  products: BestSeller[];
}

const SPOTLIGHTS: SpotlightConfig[] = [
  {
    to: "/iherb-best-sellers",
    eyebrow: "Best Seller Spotlight",
    title: "iHerb-style best sellers, read label first.",
    body: "The most-bought supplements from NOW, Carlson and Doctor’s Best, with USD price snapshots and monthly buying volume. Confirm the current price on Amazon.",
    products: IHERB_BEST_SELLERS,
  },
  {
    to: "/solgar-best-sellers",
    eyebrow: "Brand Spotlight",
    title: "Solgar best sellers, read label first.",
    body: "The most-bought Solgar formulas on Amazon, with ratings, monthly volume and the Supplement Facts to check before you order.",
    products: SOLGAR_BEST_SELLERS,
  },
];

/** Homepage band linking to the best-seller pages. Leads with each page's top seller. */
export function BestSellerSpotlights() {
  return (
    <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
      <div className="editorial-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">Best Sellers</span>
            <h2 className="mt-1 font-serif text-[length:var(--text-fluid-h2)] font-bold tracking-tight text-neutral-900">
              What people are buying right now
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Two curated lists, each with Amazon price snapshots and the label details to check first.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SPOTLIGHTS.map((s) => {
            const top =
              s.products.find((p) => p.asin && AMAZON_SNAPSHOT[p.asin]?.image) ?? s.products[0];
            const topImage = top?.asin ? AMAZON_SNAPSHOT[top.asin]?.image : "";
            return (
              <Link
                key={s.to}
                to={s.to}
                className="group card-hover relative flex overflow-hidden rounded-3xl border border-neutral-200 bg-gradient-to-br from-brand-50/80 via-white to-neutral-50 shadow-sm"
              >
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white px-3 py-0.5 text-[11px] font-semibold tracking-wide text-brand-800">
                      <span className="size-1.5 rounded-full bg-brand-600" />
                      {s.eyebrow}
                    </span>
                    <h3 className="mt-3 font-serif text-xl leading-snug font-bold text-neutral-900 sm:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.body}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 group-hover:text-brand-800">
                      See {s.products.length} products
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
                {topImage && (
                  <div className="hidden w-40 shrink-0 items-center justify-center border-l border-neutral-100 bg-white/70 p-4 sm:flex">
                    <RevealImage
                      src={topImage}
                      alt={top.title}
                      loading="lazy"
                      className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
