import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShieldCheck, X } from "lucide-react";
import { GUIDES } from "@/lib/editorial/guides";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { to: "/guides", label: "Guides" },
  { to: "/categories", label: "Categories" },
  { to: "/comparisons", label: "Comparisons" },
  { to: "/methodology", label: "Method" },
  { to: "/about", label: "About" },
] as const;

const CATEGORY_BAR_LINKS: { label: string; slug?: string }[] = [
  { label: "All 8 Guides" },
  { label: "Magnesium Forms", slug: "magnesium-forms" },
  { label: "Glycinate vs. Citrate", slug: "glycinate-vs-citrate-vs-threonate" },
  { label: "Vitamin D3", slug: "vitamin-d3" },
  { label: "D3 + K2", slug: "vitamin-d3-with-k2" },
  { label: "Omega-3 Labels", slug: "omega-3-labels" },
  { label: "Women 40+", slug: "multivitamins-women-over-40" },
  { label: "Third-Party Testing", slug: "third-party-testing" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? GUIDES.filter(
        (g) =>
          g.title.toLowerCase().includes(trimmed) ||
          g.shortTitle.toLowerCase().includes(trimmed) ||
          g.categoryLabel.toLowerCase().includes(trimmed) ||
          g.summary.toLowerCase().includes(trimmed)
      ).slice(0, 5)
    : [];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (matches.length > 0) {
      setSearchFocused(false);
      setQuery("");
      void navigate({ to: "/guides/$slug", params: { slug: matches[0].slug } });
    } else {
      setSearchFocused(false);
      void navigate({ to: "/guides" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      {/* Top Botanical Green Trust Bar */}
      <div className="bg-primary-700 text-white">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-2 py-1.5 text-[11px] font-medium sm:text-xs">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 shrink-0 text-primary-200" aria-hidden="true" />
            <span>
              Forms &amp; labels first · Independent supplement literacy · Paid Amazon search links
            </span>
          </div>
          <div className="hidden items-center gap-4 text-primary-100 sm:flex">
            <Link to="/affiliate-disclosure" className="hover:text-white hover:underline">
              Affiliate Disclosure
            </Link>
            <Link to="/medical-disclaimer" className="hover:text-white hover:underline">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header with Search */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface shadow-xs">
        <div className="editorial-container flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-fg no-underline transition-opacity hover:opacity-90"
          >
            <span
              className="flex size-8.5 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white shadow-xs"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none">
                <path
                  d="M6 14.5C6 9.8056 9.8056 6 14.5 6H18V9.5C18 14.1944 14.1944 18 9.5 18H6V14.5Z"
                  fill="currentColor"
                />
                <path
                  d="M6 18L14 10"
                  stroke="#458500"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-base font-extrabold tracking-tight text-neutral-900 sm:text-lg">
              Vitamins<span className="text-primary-600">and</span>Supplement
              <span className="text-neutral-500 font-semibold">.com</span>
            </span>
          </Link>

          {/* Storefront-style Search Bar */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search forms, labels, magnesium, D3, omega-3..."
                aria-label="Search guides and supplement forms"
                className="h-10 w-full rounded-lg border border-neutral-300 bg-neutral-50 pr-11 pl-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary-600 focus:bg-white focus:ring-2 focus:ring-primary-600/15 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1 flex size-8 items-center justify-center rounded-md bg-primary-600 text-white transition-colors hover:bg-primary-700"
              >
                <Search className="size-4" />
              </button>
            </form>

            {searchFocused && trimmed.length > 0 && (
              <div className="absolute top-11 right-0 left-0 z-50 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
                {matches.length > 0 ? (
                  <ul className="divide-y divide-line">
                    {matches.map((g) => (
                      <li key={g.slug}>
                        <Link
                          to="/guides/$slug"
                          params={{ slug: g.slug }}
                          onClick={() => setQuery("")}
                          className="block px-4 py-2.5 hover:bg-primary-50"
                        >
                          <div className="text-[11px] font-semibold text-primary-700">
                            {g.categoryLabel}
                          </div>
                          <div className="text-sm font-semibold text-neutral-900">
                            {g.shortTitle}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-3 text-xs text-neutral-500">
                    No exact guide match—press Enter to browse all 8 guides.
                  </div>
                )}
              </div>
            )}
          </div>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-semibold text-neutral-700 transition-colors hover:text-primary-600 [&.active]:text-primary-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-neutral-700 hover:bg-neutral-100 lg:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Secondary Category Strip (iHerb-style horizontal quick bar) */}
        <div className="hidden border-t border-line bg-neutral-50/70 md:block">
          <div className="editorial-container flex items-center gap-1 overflow-x-auto py-1.5">
            {CATEGORY_BAR_LINKS.map((item) =>
              item.slug ? (
                <Link
                  key={item.slug}
                  to="/guides/$slug"
                  params={{ slug: item.slug }}
                  className="shrink-0 rounded-md px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-700 [&.active]:bg-primary-100 [&.active]:font-semibold [&.active]:text-primary-800"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key="all-guides"
                  to="/guides"
                  className="shrink-0 rounded-md px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-700 [&.active]:bg-primary-100 [&.active]:font-semibold [&.active]:text-primary-800"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
            <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides & forms..."
                className="h-10 flex-1 rounded-lg border border-neutral-300 bg-neutral-50 px-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary-600 px-3.5 text-sm font-semibold text-white"
              >
                Go
              </button>
            </form>
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-primary-50 hover:text-primary-700 [&.active]:bg-primary-50 [&.active]:text-primary-700"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-line bg-surface">
        <div className="editorial-container py-12">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link to="/" className="text-lg font-extrabold tracking-tight text-neutral-900">
                Vitamins<span className="text-primary-600">and</span>Supplement.com
              </Link>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-neutral-600">
                A calm, label-first guide to vitamins and supplements. We explain chemical forms,
                elemental doses, and Supplement Facts panels first—then point to transparent Amazon
                search patterns rather than paid brand rankings.
              </p>
              <p className="mt-3 text-xs text-neutral-500">
                Educational content only—not medical advice. Shopping links are paid Amazon
                Associates search links (tag:{" "}
                <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700">
                  {SITE_CONFIG.associatesTag}
                </code>
                ).
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wider text-neutral-900 uppercase">
                Explore
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link to="/guides" className="hover:text-primary-600">
                    All Guides
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="hover:text-primary-600">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/comparisons" className="hover:text-primary-600">
                    Form Comparisons
                  </Link>
                </li>
                <li>
                  <Link to="/methodology" className="hover:text-primary-600">
                    Our Method
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-primary-600">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wider text-neutral-900 uppercase">
                Disclosures &amp; Legal
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link to="/affiliate-disclosure" className="hover:text-primary-600">
                    Affiliate Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/medical-disclaimer" className="hover:text-primary-600">
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-primary-600">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-primary-600">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p>Last editorial review: {SITE_CONFIG.lastReviewed}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
