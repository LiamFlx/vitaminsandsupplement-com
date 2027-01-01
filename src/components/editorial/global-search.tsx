import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ExternalLink, FlaskConical, Search, X } from "lucide-react";
import { GUIDE_INDEX } from "@/lib/editorial/guide-index";
import { CATALOG_PRODUCTS } from "@/lib/editorial/catalog";
import { useCatalogStore } from "@/lib/editorial/cart-store";
import { buildAmazonDpUrl } from "@/lib/site-config";
import { SPRING_SOFT } from "@/components/motion/presets";

const REFERENCE_PAGES = [
  {
    to: "/tools" as const,
    title: "Supplement Label Math Calculators",
    subtitle: "Elemental mineral yield, IU to mcg converter, and fish oil EPA + DHA purity",
    keywords: "tools calculator elemental iu mcg converter fish oil purity cost per dose",
  },
  {
    to: "/comparisons" as const,
    title: "Form & Label Comparisons",
    subtitle: "Magnesium glycinate vs. citrate vs. threonate, D3 vs. D3+K2, rTG vs. EE omega-3",
    keywords: "compare comparison magnesium d3 k2 omega-3 rtg ethyl ester",
  },
  {
    to: "/methodology" as const,
    title: "Our 4-Part Evaluation Method",
    subtitle: "How we check chemical form, elemental dose, blends, and third-party seals",
    keywords: "method methodology how we evaluate usp nsf ifos",
  },
  {
    to: "/categories" as const,
    title: "Browse by Supplement Category",
    subtitle: "Minerals, fat-soluble vitamins, omega-3s, daily foundations, label literacy",
    keywords: "categories minerals vitamins omega-3 probiotics",
  },
  {
    to: "/iherb-best-sellers" as const,
    title: "iHerb-Style Best Sellers on Amazon",
    subtitle: "NOW, Carlson, and Doctor's Best formulas with label checks",
    keywords: "iherb best sellers now carlson doctors best",
  },
  {
    to: "/solgar-best-sellers" as const,
    title: "Solgar Best Sellers on Amazon",
    subtitle: "Most-bought Solgar formulas with ratings and label notes",
    keywords: "solgar best sellers gentle iron vm-75",
  },
];

export function GlobalSearchTrigger({
  open,
  onOpen,
}: {
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <>
      {/* Desktop trigger */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Search guides, forms, and supplements"
        aria-expanded={open}
        className="hidden h-11 items-center gap-2.5 rounded-full border border-neutral-200 bg-neutral-100/80 px-3.5 text-sm text-neutral-600 transition hover:border-brand-300 hover:bg-white hover:text-neutral-900 xl:inline-flex"
      >
        <Search className="size-4 text-neutral-500" aria-hidden="true" />
        <span className="whitespace-nowrap">Search guides &amp; labels…</span>
        <kbd className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-neutral-500 ring-1 ring-neutral-200">
          ⌘K
        </kbd>
      </button>

      {/* Tablet icon trigger */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Search guides, forms, and supplements"
        aria-expanded={open}
        className="hidden size-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:bg-neutral-100 md:inline-flex xl:hidden"
      >
        <Search className="size-4.5" aria-hidden="true" />
      </button>
    </>
  );
}

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { setSearchQuery } = useCatalogStore();

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const matchedGuides = useMemo(() => {
    if (!q) return GUIDE_INDEX.filter((g) => g.featured).slice(0, 4);
    return GUIDE_INDEX.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.shortTitle.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.categoryLabel.toLowerCase().includes(q),
    ).slice(0, 6);
  }, [q]);

  const matchedProducts = useMemo(() => {
    if (!q) return [];
    return CATALOG_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.chemicalForm && p.chemicalForm.toLowerCase().includes(q)) ||
        (p.thirdPartySeal && p.thirdPartySeal.toLowerCase().includes(q)),
    ).slice(0, 5);
  }, [q]);

  const matchedPages = useMemo(() => {
    if (!q) return REFERENCE_PAGES.slice(0, 3);
    return REFERENCE_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(q) ||
        page.subtitle.toLowerCase().includes(q) ||
        page.keywords.toLowerCase().includes(q),
    ).slice(0, 3);
  }, [q]);

  const hasResults =
    matchedGuides.length > 0 || matchedProducts.length > 0 || matchedPages.length > 0;

  function goToGuide(slug: string) {
    onClose();
    setQuery("");
    void navigate({ to: "/guides/$slug", params: { slug } });
  }

  function goToPage(to: (typeof REFERENCE_PAGES)[number]["to"]) {
    onClose();
    setQuery("");
    void navigate({ to });
  }

  function filterCatalogAndJump() {
    setSearchQuery(query.trim());
    onClose();
    void navigate({ to: "/", hash: "catalog" });
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-14 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search guides, forms, and supplements"
        >
          <div
            className="absolute inset-0 bg-neutral-900/45 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={SPRING_SOFT}
            className="relative z-10 flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3.5">
              <Search className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, chemical forms (glycinate, D3, rTG), or brands…"
                aria-label="Search guides, chemical forms, or brands"
                className="w-full bg-transparent text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              {!hasResults ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-neutral-800">
                    No matching guides or bottles for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Try searching a nutrient (magnesium, vitamin D3, omega-3) or a testing seal (USP, NSF).
                  </p>
                </div>
              ) : (
                <>
                  {matchedGuides.length > 0 && (
                    <div>
                      <p className="px-2 text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                        {q ? "Matching Label Guides" : "Featured Label Guides"}
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {matchedGuides.map((g) => (
                          <li key={g.slug}>
                            <button
                              type="button"
                              onClick={() => goToGuide(g.slug)}
                              className="flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-brand-50/70"
                            >
                              <div className="flex items-start gap-2.5">
                                <BookOpen
                                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                                  aria-hidden="true"
                                />
                                <div>
                                  <div className="text-sm font-semibold text-neutral-900">
                                    {g.shortTitle}
                                  </div>
                                  <div className="line-clamp-1 text-xs text-neutral-500">
                                    {g.categoryLabel} · {g.summary}
                                  </div>
                                </div>
                              </div>
                              <ArrowRight
                                className="mt-1 size-4 shrink-0 text-neutral-400"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedProducts.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between px-2">
                        <p className="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                          Catalog Bottles
                        </p>
                        <button
                          type="button"
                          onClick={filterCatalogAndJump}
                          className="text-xs font-semibold text-brand-700 hover:underline"
                        >
                          Filter in catalog →
                        </button>
                      </div>
                      <ul className="mt-1.5 space-y-1">
                        {matchedProducts.map((p) => (
                          <li key={p.id}>
                            <a
                              href={buildAmazonDpUrl(p.id)}
                              target="_blank"
                              rel="sponsored noopener noreferrer"
                              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition hover:bg-neutral-50"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <img
                                  src={p.image}
                                  alt=""
                                  className="size-9 shrink-0 rounded-lg bg-neutral-50 object-contain p-0.5"
                                />
                                <div className="min-w-0">
                                  <div className="truncate text-sm font-semibold text-neutral-900">
                                    {p.title}
                                  </div>
                                  <div className="text-xs text-neutral-500">
                                    {p.brand}
                                    {p.chemicalForm ? ` · ${p.chemicalForm}` : ""}
                                    {p.price !== null ? ` · $${p.price.toFixed(2)}` : ""}
                                  </div>
                                </div>
                              </div>
                              <ExternalLink
                                className="size-3.5 shrink-0 text-neutral-400"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchedPages.length > 0 && (
                    <div>
                      <p className="px-2 text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                        Reference Tools &amp; Pages
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {matchedPages.map((page) => (
                          <li key={page.to}>
                            <button
                              type="button"
                              onClick={() => goToPage(page.to)}
                              className="flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-brand-50/70"
                            >
                              <div className="flex items-start gap-2.5">
                                <FlaskConical
                                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                                  aria-hidden="true"
                                />
                                <div>
                                  <div className="text-sm font-semibold text-neutral-900">
                                    {page.title}
                                  </div>
                                  <div className="line-clamp-1 text-xs text-neutral-500">
                                    {page.subtitle}
                                  </div>
                                </div>
                              </div>
                              <ArrowRight
                                className="mt-1 size-4 shrink-0 text-neutral-400"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
