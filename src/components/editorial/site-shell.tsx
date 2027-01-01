import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING_SOFT, useSpringTransition } from "@/components/motion/presets";
import { FocusRing } from "@/components/motion/focus-ring";
import { Link } from "@tanstack/react-router";
import { Menu, Search, Bookmark, X } from "lucide-react";
import { CartDrawer } from "@/components/editorial/cart-drawer";
import { GlobalSearchModal, GlobalSearchTrigger } from "@/components/editorial/global-search";
import { RollingNumber } from "@/components/motion/rolling-number";
import { useCatalogStore } from "@/lib/editorial/cart-store";
import { GUIDE_INDEX } from "@/lib/editorial/guide-index";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { to: "/guides", label: "Guides" },
  { to: "/categories", label: "Categories" },
  { to: "/comparisons", label: "Comparisons" },
  { to: "/tools", label: "Tools" },
  { to: "/methodology", label: "Method" },
  { to: "/about", label: "About" },
] as const;

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[13px] font-bold tracking-[0.08em] text-white uppercase">{title}</h2>
      <div className="mt-3 flex flex-col">{children}</div>
    </div>
  );
}

function FooterLink({
  to,
  hash,
  onClick,
  children,
}: {
  to: string;
  hash?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      hash={hash}
      onClick={onClick}
      className="flex min-h-11 items-center text-sm text-on-dark underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-brand-200 pointer-fine:min-h-9"
    >
      {children}
    </Link>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { setSearchQuery, setSelectedCategory } = useCatalogStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close the drawer on Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-neutral-50 text-neutral-900">
      {/* Top Announcement Bar */}
      <div className="bg-brand-900 text-xs font-medium text-emerald-50">
        <div className="editorial-container flex items-center justify-center gap-2 py-2 sm:justify-end">
          <div className="flex shrink-0 items-center gap-3 text-emerald-200 sm:gap-4">
            <span className="hidden sm:inline">Direct Amazon links</span>
            <span className="hidden sm:inline" aria-hidden="true">•</span>
            <span>Independent label guidance</span>
            <span className="sm:hidden" aria-hidden="true">•</span>
            <span className="sm:hidden">No paid rankings</span>
          </div>
        </div>
      </div>

      {/* Sticky glass header: logo | centered links | search + primary CTA */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 shadow-[0_1px_12px_-4px_rgba(15,61,46,0.06)] supports-[backdrop-filter]:bg-white/75 supports-[backdrop-filter]:backdrop-blur-[14px] supports-[backdrop-filter]:backdrop-saturate-150">
        <div className="editorial-container">
          <div className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
            {/* Zone 1: brand */}
            <Link to="/" className="flex min-h-12 shrink-0 items-center gap-2.5">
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
              <span className="block text-sm font-bold tracking-tight text-neutral-900 sm:text-base">
                Vitamins<span className="text-brand-600">&amp;</span>Supplements
              </span>
            </Link>

            {/* Zone 2: centered primary links (desktop) */}
            <NavLinks />

            {/* Zone 3: utilities + primary CTA */}
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              <GlobalSearchTrigger open={searchOpen} onOpen={() => setSearchOpen(true)} />

              <Link
                to="/guides"
                className="btn-kinetic hidden min-h-12 items-center gap-2 rounded-full bg-brand-900 px-4 text-sm font-semibold whitespace-nowrap text-white shadow-sm hover:bg-brand-800 sm:inline-flex"
              >
                <span>{GUIDE_INDEX.length} Label Guides</span>
              </Link>

              <CartButton />

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 active:bg-neutral-200 lg:hidden"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <div className="pb-3 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full items-center gap-2.5 rounded-full border border-neutral-200/80 bg-neutral-100 px-4 py-2.5 text-left text-sm text-neutral-500 transition hover:border-brand-300 hover:bg-white"
            >
              <Search className="size-4 shrink-0 text-neutral-500" aria-hidden="true" />
              <span>Search guides, forms, or brands…</span>
            </button>
          </div>
        </div>
      </header>

      <FocusRing />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />

      {/* Mobile slide-over drawer. Rendered outside the header: the header's
          backdrop-filter would otherwise become the containing block for fixed children. */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={SPRING_SOFT}
              drag="x"
              onDragStartCapture={(e) => e.preventDefault()}
              style={{ touchAction: "pan-y" }}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0, right: 0.4 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 90 || info.velocity.x > 500) setMobileMenuOpen(false);
              }}
              className="absolute inset-y-0 right-0 flex h-dvh w-[min(86vw,22rem)] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 px-4">
                <span className="text-sm font-bold tracking-tight text-neutral-900">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-100"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav
                className="flex flex-1 flex-col gap-1 overflow-y-auto p-3"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-4 text-base font-semibold text-neutral-800 hover:bg-brand-50 hover:text-brand-800 [&.active]:bg-brand-50 [&.active]:text-brand-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="shrink-0 border-t border-neutral-200 p-4">
                <Link
                  to="/guides"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {GUIDE_INDEX.length} Label Guides
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      {/* Footer: production version (dark botanical band, live links only) */}
      <footer className="bg-brand-900 pb-[env(safe-area-inset-bottom)] text-on-dark">
        <div className="editorial-container pt-14 pb-7 lg:pt-16">
          <div className="grid grid-cols-2 gap-x-7 gap-y-9 min-[901px]:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Brand column */}
            <div className="col-span-2 min-[901px]:col-span-1">
              <Link
                to="/"
                className="inline-flex min-h-12 items-center gap-2.5 text-base font-bold tracking-tight text-white"
              >
                <span
                  className="flex size-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15"
                  aria-hidden="true"
                >
                  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c4.5 2.5 7 6.5 7 11a7 7 0 01-14 0c0-4.5 2.5-8.5 7-11z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v8m0-5l3-2m-3 4l-3-2" />
                  </svg>
                </span>
                <span>
                  Vitamins<span className="text-brand-200">&amp;</span>Supplements
                </span>
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-on-dark">
                A calm, label-first guide to vitamins &amp; supplements. Some product links are
                affiliate links, so we may earn a commission at no extra cost to you.{" "}
                <Link
                  to="/affiliate-disclosure"
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white focus-visible:outline-brand-200"
                >
                  Affiliate Disclosure
                </Link>
              </p>
              <p className="mt-4 text-xs font-semibold tracking-wide text-white">
                {GUIDE_INDEX.length} label guides · No paid rankings
              </p>
            </div>

            <FooterColumn title="Shop by goal">
              <FooterLink to="/guides/magnesium-forms">Sleep &amp; Calm</FooterLink>
              <FooterLink to="/guides/vitamin-d3">Immune Support</FooterLink>
              <FooterLink to="/guides/omega-3-labels">Heart &amp; Omega-3</FooterLink>
              <FooterLink
                to="/"
                hash="catalog"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Digestive & Probiotics");
                }}
              >
                Gut Health
              </FooterLink>
              <FooterLink to="/guides/multivitamins-women-over-40">Women 40+</FooterLink>
              <FooterLink to="/guides/how-to-choose-a-multivitamin-2026">
                Daily Multivitamin
              </FooterLink>
            </FooterColumn>

            <FooterColumn title="Editorial guides">
              <FooterLink to="/guides/magnesium-forms">Magnesium Forms</FooterLink>
              <FooterLink to="/guides/glycinate-vs-citrate-vs-threonate">
                Glycinate vs. Citrate vs. Threonate
              </FooterLink>
              <FooterLink to="/guides/vitamin-d3">Vitamin D3</FooterLink>
              <FooterLink to="/guides/omega-3-labels">Omega-3 Labels</FooterLink>
              <FooterLink to="/guides/how-to-read-supplement-facts">
                Reading a Facts Panel
              </FooterLink>
              <FooterLink to="/guides">All {GUIDE_INDEX.length} Guides</FooterLink>
            </FooterColumn>

            <FooterColumn title="Company &amp; legal">
              <FooterLink to="/affiliate-disclosure">Affiliate Disclosure</FooterLink>
              <FooterLink to="/medical-disclaimer">Medical Disclaimer</FooterLink>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Use</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/team">Team</FooterLink>
              <a
                href="mailto:editorial@vitaminsandsupplement.com"
                className="flex min-h-11 items-center text-sm text-on-dark underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-brand-200 pointer-fine:min-h-9"
              >
                Contact
              </a>
            </FooterColumn>
          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-2.5 border-t border-white/10 pt-5 text-xs text-on-dark">
            <span>© {new Date().getFullYear()} VitaminsandSupplement.com</span>
            <span>
              Last editorial review: {SITE_CONFIG.lastReviewed} · Educational information only, not
              medical advice.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Desktop primary links. A pill glides under whichever link the pointer is on. */
function NavLinks() {
  const [hovered, setHovered] = useState<string | null>(null);
  const transition = useSpringTransition();
  return (
    <nav
      className="hidden items-center justify-center gap-1 lg:flex"
      aria-label="Main navigation"
      onPointerLeave={() => setHovered(null)}
    >
      {NAV_LINKS.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(item.to);
          }}
          className="relative inline-flex min-h-12 items-center rounded-full px-3.5 text-sm font-semibold text-neutral-600 transition-colors duration-200 hover:text-brand-800 [&.active]:bg-brand-50 [&.active]:text-brand-800"
        >
          {hovered === item.to && (
            <motion.span
              aria-hidden="true"
              layoutId="nav-hover"
              transition={transition}
              className="absolute inset-0 rounded-full bg-brand-50"
            />
          )}
          <span className="relative">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

/** Header shortlist: opens the saved bottles drawer and shows the item count. */
function CartButton() {
  const { cart, setCartOpen } = useCatalogStore();
  const count = cart.reduce((sum, entry) => sum + entry.qty, 0);
  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      aria-label={`Open label shortlist, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative inline-flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 active:bg-neutral-200"
    >
      <Bookmark className="size-5" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
          <RollingNumber value={count} />
        </span>
      )}
    </button>
  );
}
