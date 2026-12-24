import { useSpotlight } from "@/components/editorial/use-spotlight";
import { cardLinkHandler } from "@/components/editorial/card-link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RollingNumber } from "@/components/motion/rolling-number";
import { staggerEnter } from "@/components/motion/presets";
import { GlidePill } from "@/components/motion/glide-pill";
import { TiltCard } from "@/components/motion/tilt-card";
import { ExternalLink } from "lucide-react";
import { AMAZON_SNAPSHOT } from "@/lib/editorial/amazon-snapshot.generated";
import { bestSellerSearchUrl, type BestSeller } from "@/lib/editorial/best-sellers";
import { buildAmazonDpUrl } from "@/lib/site-config";
import { RevealImage } from "./reveal-image";

type SortKey = "best" | "rating" | "reviews" | "price-asc" | "price-desc";

const SORT_LABELS: Record<SortKey, string> = {
  best: "Best selling",
  rating: "Highest rated",
  reviews: "Most reviewed",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

const CATEGORY_ICON: Record<string, string> = {
  Minerals: "🪨",
  "Omega-3": "🐟",
  Vitamins: "☀️",
  Digestive: "🌾",
  Specialty: "🌿",
  "Joint & Beauty": "✨",
  "Joint & Skin": "🦴",
  Multivitamins: "💊",
};

/** "40K+" -> 40000, "800+" -> 800. Unparseable -> 0. */
function parseVolume(v: string): number {
  const m = /^(\d+)(K?)/.exec(v);
  return m ? Number(m[1]) * (m[2] ? 1000 : 1) : 0;
}

function formatReviews(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${Number.isInteger(k) ? k : k.toFixed(1)}K`;
}

function stars(rating: number): string {
  const full = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) => (i < full ? "★" : "☆")).join("");
}

function priceOf(p: BestSeller): number | null {
  return p.asin ? (AMAZON_SNAPSHOT[p.asin]?.price ?? null) : null;
}

function comparePrice(a: BestSeller, b: BestSeller): number {
  const pa = priceOf(a) ?? Number.POSITIVE_INFINITY;
  const pb = priceOf(b) ?? Number.POSITIVE_INFINITY;
  return pa === pb ? 0 : pa < pb ? -1 : 1;
}

interface BestSellerExplorerProps {
  products: BestSeller[];
  /** Show the brand filter (only useful when the list spans several brands). */
  showBrandFilter?: boolean;
  /** Human label for the product source, used in the accessible names. */
  sourceLabel: string;
}

export function BestSellerExplorer({
  products,
  showBrandFilter = false,
  sourceLabel,
}: BestSellerExplorerProps) {
  const [category, setCategory] = useState<string>("All");
  const [brand, setBrand] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("best");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );
  const brands = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.brand))).sort()],
    [products],
  );

  const visible = useMemo(() => {
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) && (brand === "All" || p.brand === brand),
    );
    const sorted = [...list];
    switch (sort) {
      case "best":
        sorted.sort(
          (a, b) => parseVolume(b.volume) - parseVolume(a.volume) || b.reviews - a.reviews,
        );
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case "reviews":
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      case "price-asc":
        sorted.sort(comparePrice);
        break;
      case "price-desc":
        sorted.sort((a, b) => comparePrice(b, a));
        break;
    }
    return sorted;
  }, [products, category, brand, sort]);

  return (
    <section id="products" className="scroll-mt-24 border-t border-neutral-200 bg-neutral-50 py-14">
      <div className="editorial-container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="eyebrow">
              Best sellers · {sourceLabel}
            </span>
            <h2 className="section-title">
              Browse the list
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-neutral-600">
              Filter by category, then sort by what matters to you. Prices are in USD from
              Amazon.com.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
            {showBrandFilter && (
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                aria-label="Filter by brand"
                className="min-h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white cursor-pointer px-3 sm:w-auto text-base text-neutral-700 transition-colors hover:border-neutral-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none md:text-sm"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === "All" ? "All brands" : b}
                  </option>
                ))}
              </select>
            )}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort products"
              className={`min-h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white cursor-pointer px-3 sm:w-auto ${showBrandFilter ? "" : "col-span-2"} text-base text-neutral-700 transition-colors hover:border-neutral-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none md:text-sm`}
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  Sort: {SORT_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Filter by category"
        >
          {categories.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={`relative inline-flex min-h-12 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "border-brand-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-600 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-800"
                }`}
              >
                {active && (
                  <GlidePill layoutId="best-seller-tabs-pill" className="bg-brand-900 shadow-sm" />
                )}
                <span className="relative">{c === "All" ? "All categories" : c}</span>
              </button>
            );
          })}
        </div>

        <p className="mb-5 text-sm text-neutral-500">
          <span className="font-semibold text-neutral-900 num">
            <RollingNumber value={visible.length} />
          </span>{" "}
          products
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((p, idx) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={staggerEnter(idx)}
                className="h-full"
              >
                <BestSellerCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function BestSellerCard({ product: p }: { product: BestSeller }) {
  const spot = useSpotlight();
  const live = p.asin ? AMAZON_SNAPSHOT[p.asin] : undefined;
  const price = live?.price ?? null;
  const image = live?.image ?? "";
  const hasListing = Boolean(p.asin);
  const icon = CATEGORY_ICON[p.category] ?? "🌿";

  return (
    <TiltCard>
      <article
        {...spot}
        onClick={cardLinkHandler(
          hasListing && p.asin ? buildAmazonDpUrl(p.asin) : bestSellerSearchUrl(p),
        )}
        className="relative cursor-pointer spotlight group h-full flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-brand-200 hover:shadow-[0_20px_38px_-14px_rgba(15,61,46,0.16),0_4px_12px_-4px_rgba(13,148,136,0.08)]"
      >
        <div className="skeleton-host relative aspect-[4/3] overflow-hidden border-b border-neutral-100 sm:aspect-square bg-gradient-to-br from-brand-50/70 to-neutral-50">
          {p.badge && (
            <span
              className={`absolute top-3 left-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                p.badge === "Best Seller" || p.badge === "Top Rated" || p.badge === "#1 Top Rated"
                  ? "bg-amber-100 text-amber-900"
                  : "bg-brand-600 text-white"
              }`}
            >
              {p.badge}
            </span>
          )}
          {image ? (
            <RevealImage
              src={image}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain p-8 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <span
              className="absolute inset-0 flex items-center justify-center text-5xl"
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-brand-600 uppercase">
            <span className="truncate">{p.brand}</span>
            <span className="shrink-0 text-neutral-500 normal-case">{p.category}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 min-h-[2.75rem] text-sm leading-snug font-semibold text-neutral-900">
            <a
              href={hasListing && p.asin ? buildAmazonDpUrl(p.asin) : bestSellerSearchUrl(p)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="hover:underline"
            >
              {p.title}
            </a>
          </h3>
          <p className="mt-0.5 min-h-[1rem] text-xs text-neutral-500">{p.size || "\u00a0"}</p>

          <div className="mt-2.5 flex min-h-[1.5rem] items-start">
            {p.volume && (
              <span className="inline-flex w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
                {p.volume} bought last month
              </span>
            )}
          </div>

          <div className="mt-2.5 flex items-center gap-1.5 text-xs">
            <span className="text-sm tracking-tight text-amber-700" aria-hidden="true">
              {stars(p.rating)}
            </span>
            <span className="font-semibold text-neutral-800 num">{p.rating.toFixed(1)}</span>
            <span className="text-neutral-500 num">({formatReviews(p.reviews)} reviews)</span>
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-4">
            {hasListing ? (
              <span
                className={`text-lg font-bold num ${price !== null ? "text-neutral-900" : "text-neutral-500"}`}
              >
                {price !== null ? `$${price.toFixed(2)}` : "Unavailable"}
              </span>
            ) : (
              <span className="text-xs font-semibold text-neutral-600">Check price on Amazon</span>
            )}
            <a
              href={hasListing && p.asin ? buildAmazonDpUrl(p.asin) : bestSellerSearchUrl(p)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              aria-label={`View ${p.title} on Amazon (opens in a new tab)`}
              className="relative z-10 btn-kinetic inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <span>View on Amazon</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
