import { useState } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useCatalogStore } from "@/lib/editorial/cart-store";
import { GUIDES } from "@/lib/editorial/guides";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { to: "/guides", label: "Guides" },
  { to: "/categories", label: "Categories" },
  { to: "/comparisons", label: "Comparisons" },
  { to: "/methodology", label: "Method" },
  { to: "/about", label: "About" },
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { searchQuery, setSearchQuery } = useCatalogStore();
  const location = useLocation();
  const navigate = useNavigate();

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    if (location.pathname !== "/" && value.trim().length > 0) {
      void navigate({ to: "/" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-neutral-50 text-neutral-900">
      {/* Top Announcement Bar */}
      <div className="bg-brand-900 text-xs font-medium text-emerald-50">
        <div className="editorial-container flex items-center justify-end gap-2 py-2">
          <div className="hidden shrink-0 items-center gap-4 text-emerald-200 sm:flex">
            <span>Direct Amazon links</span>
            <span>•</span>
            <span>Independent label guidance</span>
          </div>
        </div>
      </div>

      {/* Sticky Header & Navigation */}
      <header className="glass-panel sticky top-0 z-40 border-b border-neutral-200/80 shadow-[0_1px_12px_-4px_rgba(15,61,46,0.06)]">
        <div className="editorial-container">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link to="/" className="flex shrink-0 items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-brand-900 text-white shadow-sm">
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3c4.5 2.5 7 6.5 7 11a7 7 0 01-14 0c0-4.5 2.5-8.5 7-11z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v8m0-5l3-2m-3 4l-3-2"
                  />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold tracking-tight text-neutral-900 sm:text-base">
                  Vitamins<span className="text-brand-600">&amp;</span>Supplements
                </span>
              </div>
            </Link>

            {/* Global Search Bar */}
            <div className="hidden max-w-md flex-1 md:block">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search Magnesium, Omega-3, NOW Foods, Vitamin D3..."
                  aria-label="Search supplements or brands"
                  className="w-full rounded-full border border-transparent bg-neutral-100 py-2.5 pr-4 pl-10 text-sm transition outline-none focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </div>

            {/* Nav Links + Actions */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <nav className="mr-2 hidden items-center gap-5 lg:flex" aria-label="Main navigation">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="text-sm font-semibold text-neutral-600 transition-colors hover:text-brand-700 [&.active]:text-brand-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                to="/guides"
                className="btn-kinetic relative hidden items-center gap-2 rounded-full bg-brand-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-800 sm:inline-flex sm:text-sm"
              >
                <span>{GUIDES.length} Label Guides</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 lg:hidden"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="pb-3 md:hidden">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search supplements or brands..."
                aria-label="Search supplements or brands"
                className="w-full rounded-full border border-transparent bg-neutral-100 py-2 pr-4 pl-10 text-sm transition outline-none focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-neutral-200 bg-white px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <Link
                to="/guides"
                onClick={() => setMobileMenuOpen(false)}
                className="mb-1 rounded-xl bg-brand-900 px-3 py-2.5 text-center text-sm font-semibold text-white sm:hidden"
              >
                {GUIDES.length} Label Guides
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-brand-50 hover:text-brand-800 [&.active]:bg-brand-50 [&.active]:text-brand-800"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="mt-16 border-t border-neutral-200 bg-white pb-[env(safe-area-inset-bottom)]">
        <div className="editorial-container py-12">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-2">
              <Link to="/" className="text-base font-bold text-neutral-900">
                Vitamins<span className="text-brand-600">&amp;</span>Supplements
              </Link>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-neutral-500">
                An independent, label-first guide to choosing supplements. Some product links are
                affiliate links, so we may earn a commission at no extra cost to you. See our
                Affiliate Disclosure.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wider text-neutral-900 uppercase">
                Editorial Guides
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link to="/guides" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    All {GUIDES.length} Guides
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/comparisons" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Form Comparisons
                  </Link>
                </li>
                <li>
                  <Link to="/methodology" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Four-Part Method
                  </Link>
                </li>
                <li>
                  <Link to="/iherb-best-sellers" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    iHerb Best Sellers
                  </Link>
                </li>
                <li>
                  <Link to="/solgar-best-sellers" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Solgar Best Sellers
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Team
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
                  <Link to="/affiliate-disclosure" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Affiliate Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/medical-disclaimer" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="inline-flex min-h-8 items-center hover:text-brand-700">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p>Last editorial review: {SITE_CONFIG.lastReviewed}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
