import { useSpotlight } from "@/components/editorial/use-spotlight";
import { cardLinkHandler } from "@/components/editorial/card-link";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { PRICES_AS_OF } from "@/lib/editorial/guide-products";
import { RevealImage } from "./reveal-image";
import { AMAZON_SNAPSHOT } from "@/lib/editorial/amazon-snapshot.generated";
import { buildAmazonDpUrl, buildAmazonSearchUrl } from "@/lib/site-config";

type BadgeVariant = "pick" | "tested" | "popular";
type FormatKind = "tablet" | "softgel" | "capsule" | "gummy";

interface RecommendedProduct {
  id: string;
  asin: string;
  hasAsinImage?: boolean;
  customImageUrl?: string;
  brand: string;
  title: string;
  shortLabel: string;
  format: FormatKind;
  accentHex: string;
  tintHex: string;
  meta: string;
  rating: number;
  stars: string;
  reviewsText: string;
  why: string;
  featured?: boolean;
  badges: { label: string; variant: BadgeVariant }[];
  formTag: string;
  sealTag?: string;
  searchQuery: string;
}

const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  {
    id: "one-a-day-mens",
    asin: "B001F71XAI",
    hasAsinImage: true,
    brand: "One A Day",
    title: "Multivitamin for Men — 200 Count",
    shortLabel: "Men's Multi",
    format: "tablet",
    accentHex: "#0f766e",
    tintHex: "#ccfbf1",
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
    formTag: "Daily Tablet Multi",
    searchQuery: "One A Day Men's Multivitamin 200 Count",
  },
  {
    id: "centrum-silver-women",
    asin: "B09KCCVL9V",
    hasAsinImage: true,
    brand: "Centrum",
    title: "Silver Women’s Multivitamin 50+ — 200 Tablets",
    shortLabel: "Silver 50+",
    format: "tablet",
    accentHex: "#7c3aed",
    tintHex: "#ede9fe",
    meta: "Tablet · Designed for women 50 and over",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 37.4K reviews",
    why: "Popular age-specific formula with strong consumer trust and high monthly sales volume.",
    badges: [{ label: "USP Verified", variant: "tested" }],
    formTag: "50+ Tablet Multi",
    sealTag: "USP Verified",
    searchQuery: "Centrum Silver Women's Multivitamin 50+ 200 Tablets",
  },
  {
    id: "preservision-areds-2",
    asin: "B00DJUK8HS",
    hasAsinImage: true,
    brand: "PreserVision",
    title: "AREDS 2 Eye Vitamins — 120 Softgels",
    shortLabel: "AREDS 2",
    format: "softgel",
    accentHex: "#0284c7",
    tintHex: "#e0f2fe",
    meta: "Softgel · Lutein, Zeaxanthin, Zinc & Antioxidants",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 56.9K reviews",
    why: "Well-known formula based on the AREDS 2 study. Frequently recommended by eye care professionals.",
    badges: [{ label: "Eye Health", variant: "pick" }],
    formTag: "Lutein + Zeaxanthin",
    searchQuery: "PreserVision AREDS 2 Eye Vitamins 120 Softgels",
  },
  {
    id: "thorne-basic-2-day",
    asin: "B00FOTMGTU",
    brand: "Thorne",
    title: "Basic Nutrients 2/Day — 60 Capsules",
    shortLabel: "Basic 2/Day",
    format: "capsule",
    accentHex: "#0f3d2e",
    tintHex: "#d1fae5",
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
    formTag: "Chelated 2-Cap Multi",
    sealTag: "NSF Certified",
    searchQuery: "Thorne Basic Nutrients 2/Day 60 Capsules",
  },
  {
    id: "natures-way-sambucus",
    asin: "B00MJ7VL1O",
    hasAsinImage: true,
    brand: "Nature’s Way",
    title: "Sambucus Elderberry Gummies — 60 ct",
    shortLabel: "Sambucus",
    format: "gummy",
    accentHex: "#9333ea",
    tintHex: "#f3e8ff",
    meta: "Gummy · Elderberry + Vitamin C, D3 & Zinc",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 115.4K reviews",
    why: "Extremely popular immune-support gummy with very high review volume and repeat purchases.",
    badges: [{ label: "Best Seller", variant: "popular" }],
    formTag: "Elderberry + C/D3/Zinc",
    searchQuery: "Nature's Way Sambucus Elderberry Gummies 60",
  },
  {
    id: "nature-made-d3-k2",
    asin: "B09SR2KX9D",
    hasAsinImage: true,
    brand: "Nature Made",
    title: "Vitamin D3 + K2 — 5000 IU, 30 Softgels",
    shortLabel: "D3 + K2",
    format: "softgel",
    accentHex: "#d97706",
    tintHex: "#fef3c7",
    meta: "Softgel · One per day · Immune & bone support focus",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 12.3K reviews",
    why: "Convenient combined D3 + K2 option from a widely trusted brand with strong monthly sales.",
    badges: [{ label: "D3 + K2", variant: "pick" }],
    formTag: "Cholecalciferol + K2",
    sealTag: "USP Verified",
    searchQuery: "Nature Made Vitamin D3 K2 5000 IU Softgels",
  },
  {
    id: "garden-of-life-women-40",
    asin: "B00K5NEPHG",
    brand: "Garden of Life",
    title: "Organics Women 40+ Multivitamin — 120 Tablets",
    shortLabel: "Women 40+",
    format: "tablet",
    accentHex: "#15803d",
    tintHex: "#dcfce7",
    meta: "Tablet · Organic · Hormone & breast health blend",
    rating: 4.7,
    stars: "★★★★★",
    reviewsText: "4.7 · 7.8K reviews",
    why: "Organic whole-food oriented multi positioned specifically for women 40+. Strong brand recognition in the clean category.",
    badges: [{ label: "Organic", variant: "tested" }],
    formTag: "Whole-Food Tablet",
    sealTag: "USDA Organic",
    searchQuery: "Garden of Life Organics Women 40+ Multivitamin 120 658010117784",
  },
  {
    id: "nature-made-d3-2000",
    asin: "B004GJYTF8",
    hasAsinImage: true,
    brand: "Nature Made",
    title: "Vitamin D3 2000 IU — 250 Softgels",
    shortLabel: "Vitamin D3",
    format: "softgel",
    accentHex: "#ca8a04",
    tintHex: "#fef9c3",
    meta: "Softgel · 250-day supply · Immune & bone support",
    rating: 4.8,
    stars: "★★★★★",
    reviewsText: "4.8 · 40.9K reviews",
    why: "Straightforward, high-value D3 option with excellent review volume and long supply size.",
    badges: [{ label: "High Volume", variant: "popular" }],
    formTag: "Cholecalciferol 50 mcg",
    sealTag: "USP Verified",
    searchQuery: "Nature Made Vitamin D3 2000 IU 250 Softgels",
  },
];

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  pick: "bg-brand-600 text-white",
  tested: "bg-emerald-100 text-emerald-900",
  popular: "bg-amber-100 text-amber-900",
};

function ProductVisual({ item }: { item: RecommendedProduct }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = AMAZON_SNAPSHOT[item.asin]?.image || item.customImageUrl || null;

  if (imageSrc && !imgFailed) {
    return (
      <RevealImage
        src={imageSrc}
        alt={item.title}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="absolute inset-0 h-full w-full object-contain p-8 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }

  const isWideJar = item.format === "gummy";
  return (
    <svg
      viewBox="0 0 120 100"
      className="absolute inset-0 m-auto h-28 w-32 drop-shadow-sm group-hover:scale-105"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x={isWideJar ? 32 : 38}
        y="10"
        width={isWideJar ? 56 : 44}
        height="11"
        rx="3.5"
        fill="#1c1917"
        opacity="0.82"
      />
      <rect x={isWideJar ? 36 : 41} y="21" width={isWideJar ? 48 : 38} height="5" fill="#d6d3d1" />
      <rect
        x={isWideJar ? 28 : 33}
        y="26"
        width={isWideJar ? 64 : 54}
        height="64"
        rx="10"
        fill="#ffffff"
        stroke="#e7e5e4"
        strokeWidth="2"
      />
      <rect
        x={isWideJar ? 33 : 38}
        y="37"
        width={isWideJar ? 54 : 44}
        height="40"
        rx="5"
        fill={item.tintHex}
      />
      <rect
        x={isWideJar ? 33 : 38}
        y="37"
        width={isWideJar ? 54 : 44}
        height="9"
        rx="3"
        fill={item.accentHex}
      />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="#1c1917"
        fontFamily="Inter, sans-serif"
      >
        {item.shortLabel}
      </text>
    </svg>
  );
}

export function FeaturedRecommendations() {
  const spot = useSpotlight();
  return (
    <section id="recommendations" className="border-t border-neutral-200 bg-white section-y">
      <div className="editorial-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">
              Criteria-Driven Selection
            </span>
            <h2 className="section-title">
              Featured Recommendations
            </h2>
            <p className="section-lede">
              Picked for label transparency. Check the Supplement Facts and third-party seals on the
              bottle before you buy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RECOMMENDED_PRODUCTS.map((item) => {
            const live = AMAZON_SNAPSHOT[item.asin];
            const priceText = live?.price != null ? `$${live.price.toFixed(2)}` : null;
            const amazonHref = item.asin
              ? buildAmazonDpUrl(item.asin)
              : buildAmazonSearchUrl(item.searchQuery);

            return (
              <article
                key={item.id}
                {...spot}
                onClick={cardLinkHandler(amazonHref)}
                className={`relative cursor-pointer group card-hover spotlight flex flex-col overflow-hidden rounded-2xl border bg-white ${
                  item.featured
                    ? "border-brand-500 shadow-[0_8px_24px_-6px_rgba(13,148,136,0.20)]"
                    : "border-neutral-200 shadow-sm"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-neutral-100 sm:aspect-square bg-gradient-to-br from-brand-50/90 to-neutral-50">
                  <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
                    {item.badges.map((badge) => (
                      <span
                        key={badge.label}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${BADGE_CLASSES[badge.variant]}`}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <ProductVisual item={item} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[11px] font-semibold tracking-wider text-brand-600 uppercase">
                    {item.brand}
                  </div>
                  <h3 className="mt-1 line-clamp-2 text-[15px] sm:min-h-[2lh] leading-snug font-semibold text-neutral-900">
                    {item.title.replace(/ — /g, "\u00a0— ")}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-4 text-neutral-500 sm:min-h-[2lh]">{item.meta}</p>

                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                    <span className="rounded-md bg-brand-50 px-2 py-0.5 font-medium text-brand-800">
                      {item.formTag}
                    </span>
                    {item.sealTag && (
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                        {item.sealTag}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    {priceText ? (
                      <span className="text-base font-bold text-neutral-900 num">{priceText}</span>
                    ) : (
                      <span className="text-xs font-semibold text-neutral-500">
                        No current price
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="text-sm tracking-tight text-amber-700" aria-hidden="true">
                      {item.stars}
                    </span>
                    <span className="text-xs text-neutral-500 num">{item.reviewsText}</span>
                  </div>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-600">{item.why}</p>

                  <div className="mt-4 pt-2">
                    <a
                      href={amazonHref}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      aria-label={`${priceText ? "View" : "Check availability of"} ${item.title} on Amazon (opens in a new tab)`}
                      className="relative z-10 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0 active:bg-brand-800"
                    >
                      <span>{priceText ? "Check price on Amazon" : "Check availability"}</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/70 p-4 text-xs leading-relaxed text-neutral-700">
          <strong className="text-brand-800">Transparency note:</strong> &ldquo;Overall Pick&rdquo;
          and quality badges reflect label transparency, third-party certification (such as USP or
          NSF), and consistent buyer feedback—not paid brand placements. Links open the product on
          Amazon; some are affiliate links. Prices as of {PRICES_AS_OF}; they can change. Educational information only, not medical advice.
        </div>
      </div>
    </section>
  );
}
