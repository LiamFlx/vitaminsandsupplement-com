import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Check, Loader2 } from "lucide-react";
import { catalogActions } from "@/lib/editorial/cart-store";

type Phase = "idle" | "loading" | "done";

/**
 * Add-to-cart with a button-to-progress sequence: idle → spinner pill → check
 * → back to idle. The label and icon cross-fade between states, and the width
 * is fixed so the button doesn't jump. Announced politely to screen readers.
 */
export function AddToCartButton({
  productId,
  disabled = false,
  className = "",
}: {
  productId: string;
  disabled?: boolean;
  className?: string;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  function add() {
    if (phase !== "idle" || disabled) return;
    setPhase("loading");
    timers.current.push(
      window.setTimeout(() => {
        catalogActions.addToCart(productId);
        setPhase("done");
        timers.current.push(window.setTimeout(() => setPhase("idle"), 1400));
      }, 420),
    );
  }

  return (
    <button
      type="button"
      onClick={add}
      disabled={disabled}
      aria-live="polite"
      className={`inline-flex min-h-12 w-full items-center justify-center rounded-xl border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        phase === "done"
          ? "border-brand-600 bg-brand-50 text-brand-800"
          : "border-brand-600 bg-white text-brand-700 hover:bg-brand-50"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={disabled ? "unavailable" : phase}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center gap-2"
        >
          {disabled && "Unavailable"}
          {!disabled && phase === "idle" && (
            <>
              <Bookmark className="size-4" aria-hidden="true" />
              Save to shortlist
            </>
          )}
          {!disabled && phase === "loading" && (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Saving…
            </>
          )}
          {!disabled && phase === "done" && (
            <>
              <Check className="size-4" aria-hidden="true" />
              Saved to shortlist
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
