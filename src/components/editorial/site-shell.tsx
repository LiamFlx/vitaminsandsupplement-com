import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { to: "/guides", label: "Guides" },
  { to: "/categories", label: "Categories" },
  { to: "/comparisons", label: "Comparisons" },
  { to: "/methodology", label: "Methodology" },
  { to: "/about", label: "About" },
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="editorial-container flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-fg no-underline transition-opacity hover:opacity-85"
          >
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-4.5" fill="none">
                <path
                  d="M6 14.5C6 9.8056 9.8056 6 14.5 6H18V9.5C18 14.1944 14.1944 18 9.5 18H6V14.5Z"
                  fill="currentColor"
                />
                <path
                  d="M6 18L14 10"
                  stroke="#0d9488"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="font-serif text-lg font-bold tracking-tight text-neutral-900">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-neutral-600 transition-colors hover:text-primary-700 [&.active]:font-semibold [&.active]:text-primary-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-neutral-700 hover:bg-neutral-100 md:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-line bg-surface px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-primary-50 hover:text-primary-700 [&.active]:bg-primary-50 [&.active]:font-semibold [&.active]:text-primary-700"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 border-t border-line bg-surface">
        <div className="editorial-container py-12">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link to="/" className="font-serif text-lg font-bold text-neutral-900">
                {SITE_CONFIG.name}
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
              <h2 className="text-xs font-semibold tracking-wider text-neutral-900 uppercase">
                Explore
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link to="/guides" className="hover:text-primary-700">
                    All Guides
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="hover:text-primary-700">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/comparisons" className="hover:text-primary-700">
                    Form Comparisons
                  </Link>
                </li>
                <li>
                  <Link to="/methodology" className="hover:text-primary-700">
                    Our Method
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-primary-700">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-neutral-900 uppercase">
                Disclosures & Legal
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link to="/affiliate-disclosure" className="hover:text-primary-700">
                    Affiliate Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/medical-disclaimer" className="hover:text-primary-700">
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-primary-700">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-primary-700">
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
