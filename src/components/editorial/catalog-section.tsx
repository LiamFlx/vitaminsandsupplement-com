import { PRICES_AS_OF } from "@/lib/editorial/guide-products";
import { useSpotlight } from "@/components/editorial/use-spotlight";
import { cardLinkHandler } from "@/components/editorial/card-link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { OriginPanel } from "@/components/motion/origin-panel";
import { RollingNumber } from "@/components/motion/rolling-number";
import { SquashSwitch } from "@/components/motion/squash-switch";
import { AddToCartButton } from "@/components/motion/add-to-cart-button";
import { staggerEnter } from "@/components/motion/presets";
import { GlidePill } from "@/components/motion/glide-pill";
import { TiltCard } from "@/components/motion/tilt-card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Search, X } from "lucide-react";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS, type CatalogProduct } from "@/lib/editorial/catalog";
import { useCatalogStore } from "@/lib/editorial/cart-store";
import { buildAmazonDpUrl } from "@/lib/site-config";
import { RevealImage } from "./reveal-image";

/** Ascending price order; unpriced items sort last in either direction. */
function comparePrice(x: CatalogProduct, y: CatalogProduct): number {
  const px = x.price ?? Number.POSITIVE_INFINITY;
  const py = y.price ?? Number.POSITIVE_INFINITY;
  return px === py ? 0 : px < py ? -1 : 1;
}

const ALL_BRANDS = Array.from(new Set(CATALOG_PRODUCTS.map((p) => p.brand))).sort();

export function CatalogSection() {
  const spot = useSpotlight();
  const {
    searchQuery,
    selectedCategory,
    selectedBrand,
    sortBy,
    setSelectedCategory,
    setSelectedBrand,
    setSortBy,
    resetFilters,
  } = useCatalogStore();

  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [quickOrigin, setQuickOrigin] = useState<{ x: number; y: number } | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [testedOnly, setTestedOnly] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const filtered = CATALOG_PRODUCTS.filter((p) => {
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchBrand = selectedBrand === "All" || p.brand === selectedBrand;
    const matchStock = !inStockOnly || p.available;
    const matchTested =
      !testedOnly ||
      Boolean(p.thirdPartySeal && p.thirdPartySeal !== "Check bottle");
    return matchSearch && matchCategory && matchBrand && matchStock && matchTested;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return comparePrice(a, b);
      case "price-desc":
        return comparePrice(b, a);
      case "rating-desc":
        return b.rating - a.rating || b.reviews - a.reviews;
      case "reviews-desc":
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  const hasFilters = Boolean(q || selectedCategory !== "All" || selectedBrand !== "All");

  return (
    <section id="catalog" className="border-t border-neutral-200 bg-neutral-50 section-y">
      <div className="editorial-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow">Shop the catalog</span>
            <h2 className="section-title">
              Verified Supplement Catalog
            </h2>
          </div>
          <p className="text-xs text-neutral-500">
            Direct links to each Amazon listing · Check Supplement Facts before ordering
          </p>
        </div>

        {/* Category Pills */}
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-3"
          role="tablist"
          aria-label="Product categories"
        >
          {CATALOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative inline-flex min-h-12 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "border-brand-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-600 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-800"
                }`}
              >
                {active && (
                  <GlidePill layoutId="catalog-tabs-pill" className="bg-brand-900 shadow-sm" />
                )}
                <span className="relative">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Toolbar: Results Count + Brand Filter + Sort */}
        <div className="glass-panel mt-3 flex flex-col justify-between gap-3 rounded-2xl border border-neutral-200/80 p-3.5 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <span className="font-semibold text-neutral-900 num">
              <RollingNumber value={sorted.length} />
            </span>
            <span>products found</span>
            <AnimatePresence>
              {hasFilters && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  onClick={resetFilters}
                  className="ml-2 text-xs font-semibold text-brand-700 hover:underline"
                >
                  Reset filters
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <div className="col-span-2 flex flex-wrap gap-3 sm:col-span-1">
              <SquashSwitch checked={inStockOnly} onChange={setInStockOnly} label="In stock only" />
              <SquashSwitch checked={testedOnly} onChange={setTestedOnly} label="Named seal / GMP" />
            </div>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filter by brand"
              className="min-h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 cursor-pointer px-3 sm:w-auto text-base text-neutral-700 transition-colors hover:border-neutral-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none md:text-sm"
            >
              <option value="All">All Brands</option>
              {ALL_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="min-h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 cursor-pointer px-3 sm:w-auto text-base text-neutral-700 transition-colors hover:border-neutral-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none md:text-sm"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="reviews-desc">Most Reviewed</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {sorted.length === 0 ? (
          <div className="animate-fade-up mt-4 rounded-3xl border border-neutral-200 bg-white py-16 text-center">
            <div className="animate-pop-in mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
              <Search className="size-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900">No matching supplements found</h3>
            <p className="mt-1 text-sm text-neutral-500">
              Try adjusting your search or clearing your active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-brand-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              View all products
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {sorted.map((p, idx) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={staggerEnter(idx)}
                  className="h-full"
                >
                  <TiltCard>
                    <article
                      {...spot}
                      onClick={cardLinkHandler(buildAmazonDpUrl(p.id))}
                      className="relative cursor-pointer spotlight h-full flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-brand-200 hover:shadow-[0_20px_38px_-14px_rgba(15,61,46,0.16),0_4px_12px_-4px_rgba(13,148,136,0.08)]"
                    >
                      <div className="skeleton-host group relative aspect-[4/3] overflow-hidden border-b border-neutral-100 bg-gradient-to-br from-brand-50/70 to-neutral-50 sm:aspect-square">
                        <RevealImage
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://placehold.co/300x300/F0FDFA/0F3D2E?text=Supplement";
                          }}
                          className="absolute inset-0 h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        {p.badge && (
                          <span className="absolute top-3 left-3 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {p.badge}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            const r = e.currentTarget.getBoundingClientRect();
                            setQuickOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                            setQuickViewProduct(p);
                          }}
                          className="absolute right-3 bottom-3 z-10 inline-flex min-h-12 items-center rounded-full border border-neutral-200 bg-white/95 px-4 text-sm font-semibold text-neutral-700 opacity-100 shadow-sm transition hover:border-brand-500 hover:text-brand-700 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                        >
                          Quick view
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wider text-brand-600 uppercase">
                          <span>{p.brand}</span>
                          <span className="font-medium text-neutral-500 normal-case">
                            {p.bought}
                          </span>
                        </div>

                        <h3 className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-snug font-semibold text-neutral-900">
                          {p.title}
                        </h3>

                        {(p.chemicalForm || p.activeDose || p.thirdPartySeal) && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
                            {p.chemicalForm && (
                              <span className="rounded-md bg-brand-50 px-2 py-0.5 font-medium text-brand-800">
                                {p.chemicalForm}
                              </span>
                            )}
                            {p.activeDose && (
                              <span className="rounded-md bg-neutral-100 px-2 py-0.5 font-medium text-neutral-700">
                                {p.activeDose}
                              </span>
                            )}
                            {p.thirdPartySeal && p.thirdPartySeal !== "Check bottle" && (
                              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                                {p.thirdPartySeal}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                          <span className="inline-flex items-center gap-0.5 font-bold text-amber-700">
                            ★ {p.rating.toFixed(1)}
                          </span>
                          <span className="text-neutral-500 num">
                            ({p.reviews.toLocaleString()})
                          </span>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                          <span
                            className={`font-bold num ${p.available ? "text-lg text-neutral-900" : "text-xs text-neutral-500"}`}
                          >
                            {p.price !== null ? `$${p.price.toFixed(2)}` : "No current price"}
                          </span>
                          <a
                            href={buildAmazonDpUrl(p.id)}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            aria-label={`${p.available ? "View" : "Check availability of"} ${p.title} on Amazon (opens in a new tab)`}
                            className="relative z-10 btn-kinetic inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white hover:bg-brand-700"
                          >
                            <span>{p.available ? "View on Amazon" : "Check availability"}</span>
                            <ExternalLink className="size-3" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <p className="mt-5 text-xs text-neutral-500">
          Prices as of {PRICES_AS_OF}; they can change. Confirm the current price on Amazon.
        </p>

        {/* Quick View Modal */}
        <AnimatePresence>
          {quickViewProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label={quickViewProduct.title}
              onClick={(e) => {
                if (e.target === e.currentTarget) setQuickViewProduct(null);
              }}
            >
              <OriginPanel
                origin={quickOrigin}
                className="relative grid w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-10 flex size-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
                >
                  <X className="size-4.5" />
                </button>

                <div className="flex items-center justify-center bg-neutral-50 p-8">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.title}
                    className="max-h-64 w-auto object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                        {quickViewProduct.brand}
                      </span>
                      {quickViewProduct.badge && (
                        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-800">
                          {quickViewProduct.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg leading-snug font-bold text-neutral-900">
                      {quickViewProduct.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-bold text-amber-600">
                        ★ {quickViewProduct.rating.toFixed(1)}
                      </span>
                      <span className="num">
                        ({quickViewProduct.reviews.toLocaleString()} reviews)
                      </span>
                      <span className="font-medium text-emerald-700">
                        · {quickViewProduct.bought}
                      </span>
                    </div>

                    <p
                      className={`mt-4 text-2xl font-extrabold num ${quickViewProduct.available ? "text-neutral-900" : "text-neutral-500"}`}
                    >
                      {quickViewProduct.price !== null
                        ? `$${quickViewProduct.price.toFixed(2)}`
                        : "No current price"}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                      Category:{" "}
                      <span className="font-medium text-neutral-700">
                        {quickViewProduct.category}
                      </span>
                      . Catalog item linked to its Amazon listing. Verify dosage and serving details
                      on the product label before use.
                    </p>

                    {quickViewProduct.guideSlug && (
                      <Link
                        to="/guides/$slug"
                        params={{ slug: quickViewProduct.guideSlug }}
                        onClick={() => setQuickViewProduct(null)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-800"
                      >
                        Read our label guide for this form
                        <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <AddToCartButton
                      productId={quickViewProduct.id}
                      disabled={!quickViewProduct.available}
                    />
                    <a
                      href={buildAmazonDpUrl(quickViewProduct.id)}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
                    >
                      <span>
                        {quickViewProduct.available ? "View on Amazon" : "Check availability on Amazon"}
                      </span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </OriginPanel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
