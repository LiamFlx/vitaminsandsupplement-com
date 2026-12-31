import { ExternalLink, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING } from "@/components/motion/presets";
import { CATALOG_PRODUCTS } from "@/lib/editorial/catalog";
import { catalogActions, useCatalogStore } from "@/lib/editorial/cart-store";
import { HoldToConfirm } from "@/components/motion/hold-to-confirm";
import { buildAmazonProductUrl } from "@/lib/site-config";

export function CartDrawer() {
  const { cart, cartOpen, toastMessage, updateQty, setCartOpen } = useCatalogStore();

  const subtotal = cart.reduce((sum, entry) => {
    const product = CATALOG_PRODUCTS.find((p) => p.id === entry.id);
    return sum + (product?.price ?? 0) * entry.qty;
  }, 0);

  return (
    <>
      {cartOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Label Shortlist"
        >
          <div
            className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-neutral-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">Label Shortlist</h2>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Saved bottles to compare before opening Amazon
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-700"
                aria-label="Close shortlist"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-neutral-500">
                  <p className="text-sm font-medium text-neutral-600">Your shortlist is empty</p>
                  <p className="mt-1 text-xs">
                    Save supplements from the catalog to compare their forms, seals, and prices.
                  </p>
                </div>
              ) : (
                cart.map((entry) => {
                  const p = CATALOG_PRODUCTS.find((item) => item.id === entry.id);
                  if (!p) return null;
                  const lineTotal = (p.price ?? 0) * entry.qty;
                  return (
                    <div
                      key={p.id}
                      className="flex gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="size-16 shrink-0 rounded-xl bg-neutral-50 object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] font-semibold text-brand-700 uppercase">
                            {p.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() => updateQty(p.id, -entry.qty)}
                            className="rounded-md p-1 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
                            aria-label={`Remove ${p.title} from shortlist`}
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="line-clamp-2 text-xs font-semibold text-neutral-900">
                          {p.title}
                        </p>
                        {p.chemicalForm && (
                          <p className="mt-1 text-[11px] text-neutral-600">
                            Form: <span className="font-medium text-neutral-800">{p.chemicalForm}</span>
                            {p.thirdPartySeal && p.thirdPartySeal !== "Not listed on front" && (
                              <> · <span className="font-semibold text-brand-700">{p.thirdPartySeal}</span></>
                            )}
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center overflow-hidden rounded-lg border border-neutral-200 text-xs">
                            <button
                              type="button"
                              onClick={() => updateQty(p.id, -1)}
                              className="px-2.5 py-1 hover:bg-neutral-100"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="px-2.5 py-1 font-semibold num">{entry.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(p.id, 1)}
                              className="px-2.5 py-1 hover:bg-neutral-100"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm font-bold text-neutral-900 num">
                              {p.price !== null ? `$${lineTotal.toFixed(2)}` : "—"}
                            </span>
                            <a
                              href={buildAmazonProductUrl(p.url)}
                              target="_blank"
                              rel="sponsored noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-brand-700"
                              title="View on Amazon"
                            >
                              Amazon <ExternalLink className="size-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="space-y-3 border-t border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Estimated Amazon total</span>
                <span className="text-lg font-extrabold text-neutral-900 num">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-neutral-500">
                VitaminsandSupplement.com does not process orders. Open any item&apos;s Amazon link
                to verify its Supplement Facts panel and complete your purchase.
              </p>
              {cart.length > 0 && (
                <HoldToConfirm
                  onConfirm={() => {
                    catalogActions.clearCart();
                    catalogActions.showToast("Shortlist cleared");
                  }}
                >
                  Hold to clear shortlist
                </HoldToConfirm>
              )}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING}
            className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
