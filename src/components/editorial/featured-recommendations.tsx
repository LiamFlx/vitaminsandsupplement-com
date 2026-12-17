import { ExternalLink } from "lucide-react";
import { buildAmazonSearchUrl } from "@/lib/site-config";

type BadgeVariant = "pick" | "tested" | "popular";

interface RecommendedProduct {
  id: string;
  brand: string;
  title: string;
  shortLabel: string;
  meta: string;
  rating: number;
  stars: string;
  reviewsText: string;
  why: string;
  featured?: boolean;
  badges: { label: string; variant: BadgeVariant }[];
  searchQuery: string;
}

const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  {
    id: "one-a-day-mens",
    brand: "One A Day",
    title: "Multivitamin for Men — 200 Count",
    shortLabel: "One A Day\nMen’s Multi",
    meta: "Tablet · Daily formula with Vitamin D, Zinc & B vitamins",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 59.3K reviews",
    why: "Solid everyday multi with strong ratings and high purchase volume. Good baseline option for general nutritional support.",
    featured: true,
    badges: [
      { label: "Overall Pick", variant: "pick" },
      { label: "60K+ bought", variant: "popular" },
    ],
    searchQuery: "One A Day Men's Multivitamin 200 Count",
  },
  {
    id: "centrum-silver-women",
    brand: "Centrum",
    title: "Silver Women’s Multivitamin 50+ — 200 Tablets",
    shortLabel: "Centrum\nSilver Women",
    meta: "Tablet · Designed for women 50 and over",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 37.4K reviews",
    why: "Popular age-specific formula with strong consumer trust and high monthly sales volume.",
    badges: [{ label: "USP Verified*", variant: "tested" }],
    searchQuery: "Centrum Silver Women's Multivitamin 50+ 200 Tablets",
  },
  {
    id: "preservision-areds-2",
    brand: "PreserVision",
    title: "AREDS 2 Eye Vitamins — 120 Softgels",
    shortLabel: "PreserVision\nAREDS 2",
    meta: "Softgel · Lutein, Zeaxanthin, Zinc & Antioxidants",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 56.9K reviews",
    why: "Well-known formula based on the AREDS 2 study. Frequently recommended by eye care professionals.",
    badges: [{ label: "Eye Health", variant: "pick" }],
    searchQuery: "PreserVision AREDS 2 Eye Vitamins 120 Softgels",
  },
  {
    id: "thorne-basic-2-day",
    brand: "Thorne",
    title: "Basic Nutrients 2/Day — 60 Capsules",
    shortLabel: "Thorne\nBasic 2/Day",
    meta: "Capsule · High bioavailability · Gluten, dairy & soy free",
    rating: 4.4,
    stars: "★★★★☆",
    reviewsText: "4.4 · 8.1K reviews",
    why: "Premium option focused on form quality and third-party certification. Preferred by many who prioritize clean formulas.",
    featured: true,
    badges: [
      { label: "NSF Certified", variant: "tested" },
      { label: "Quality Focus", variant: "pick" },
    ],
    searchQuery: "Thorne Basic Nutrients 2/Day 60 Capsules",
  },
  {
    id: "natures-way-sambucus",
    brand: "Nature’s Way",
    title: "Sambucus Elderberry Gummies — 60 ct",
    shortLabel: "Nature’s Way\nSambucus",
    meta: "Gummy · Elderberry + Vitamin C, D3 & Zinc",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 115.4K reviews",
    why: "Extremely popular immune-support gummy with very high review volume and repeat purchases.",
    badges: [{ label: "Best Seller", variant: "popular" }],
    searchQuery: "Nature's Way Sambucus Elderberry Gummies 60",
  },
  {
    id: "nature-made-d3-k2",
    brand: "Nature Made",
    title: "Vitamin D3 + K2 — 5000 IU, 30 Softgels",
    shortLabel: "Nature Made\nD3 + K2",
    meta: "Softgel · One per day · Immune & bone support focus",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 12.3K reviews",
    why: "Convenient combined D3 + K2 option from a widely trusted brand with strong monthly sales.",
    badges: [{ label: "D3 + K2", variant: "pick" }],
    searchQuery: "Nature Made Vitamin D3 K2 5000 IU Softgels",
  },
  {
    id: "garden-of-life-women-40",
    brand: "Garden of Life",
    title: "Organics Women 40+ Multivitamin — 120 Tablets",
    shortLabel: "Garden of Life\nWomen 40+",
    meta: "Tablet · Organic · Hormone & breast health blend",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 7.8K reviews",
    why: "Organic whole-food oriented multi positioned specifically for women 40+. Strong brand recognition in the clean category.",
    badges: [{ label: "Organic", variant: "tested" }],
    searchQuery: "Garden of Life Organics Women 40+ Multivitamin 120",
  },
  {
    id: "nature-made-d3-2000",
    brand: "Nature Made",
    title: "Vitamin D3 2000 IU — 250 Softgels",
    shortLabel: "Nature Made\nVitamin D3",
    meta: "Softgel · 250-day supply · Immune & bone support",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 40.9K reviews",
    why: "Straightforward, high-value D3 option with excellent review volume and long supply size.",
    badges: [{ label: "High Volume", variant: "popular" }],
    searchQuery: "Nature Made Vitamin D3 2000 IU 250 Softgels",
  },
];

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  pick: "bg-brand-600 text-white",
  tested: "bg-brand-100 text-brand-800",
  popular: "bg-amber-100 text-amber-900",
};

export function FeaturedRecommendations() {
  return (
    <section id="recommendations" className="border-t border-slate-200 bg-white py-12">
      <div className="editorial-container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
              Criteria-Driven Selection
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Featured Recommendations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Curated selection styled for educational clarity—verify Supplement Facts and third-party
              seals on the bottle before ordering.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RECOMMENDED_PRODUCTS.map((item) => (
            <article
              key={item.id}
              className={`card-hover flex flex-col overflow-hidden rounded-2xl border bg-white ${
                item.featured
                  ? "border-brand-500 shadow-[0_8px_24px_-6px_rgba(5,150,105,0.22)]"
                  : "border-slate-200 shadow-sm"
              }`}
            >
              <div className="relative flex h-44 items-center justify-center border-b border-slate-100 bg-gradient-to-br from-brand-50 to-slate-50 p-4">
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {item.badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${BADGE_CLASSES[badge.variant]}`}
                    >
                      {badge.label}
                    </span>
                  ))}
                </div>

                <div className="flex h-26 w-24 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 text-center text-xs leading-tight font-bold whitespace-pre-line text-brand-800 shadow-md">
                  {item.shortLabel}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4.5">
                <div className="text-[11px] font-semibold tracking-wider text-brand-700 uppercase">
                  {item.brand}
                </div>
                <h3 className="mt-1 line-clamp-2 text-[15px] leading-snug font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500">{item.meta}</p>

                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="text-sm tracking-tight text-amber-500" aria-hidden="true">
                    {item.stars}
                  </span>
                  <span className="text-xs text-slate-500 num">{item.reviewsText}</span>
                </div>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-600">{item.why}</p>

                <div className="mt-4 pt-2">
                  <a
                    href={buildAmazonSearchUrl(item.searchQuery)}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700"
                  >
                    <span>View on Amazon</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 rounded-2xl border border-brand-100 bg-brand-50/70 p-4 text-xs leading-relaxed text-slate-700">
          <strong className="text-brand-900">Transparency note:</strong> &ldquo;Overall Pick&rdquo;
          and quality badges reflect label transparency, third-party certification (such as USP or
          NSF), and consistent buyer feedback—not paid brand placements. Outbound buttons open
          Amazon Associates search links. Educational information only, not medical advice.
        </div>
      </div>
    </section>
  );
}
