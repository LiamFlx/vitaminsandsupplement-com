import type { ErrorComponentProps } from "@tanstack/react-router";
import { RotateCcw, TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

/**
 * Route-level error state. A frosted card with a spring entrance; the message stays
 * visible and "Try again" re-renders the failed route through the router's reset.
 */
export function AppErrorComponent({ error, reset }: ErrorComponentProps) {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-bg px-6 py-16">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 size-[480px] -translate-x-1/2 rounded-full bg-brand-100/60 blur-3xl"
        aria-hidden="true"
      />
      <section
        role="alert"
        className="animate-modal-in glass-surface relative w-full max-w-md rounded-3xl p-8 text-center"
      >
        <span className="animate-pop-in mx-auto flex size-14 items-center justify-center rounded-2xl bg-error-500/10 text-error-600">
          <TriangleAlert className="size-7" strokeWidth={2} aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-serif text-2xl font-semibold text-fg">Something went wrong</h1>
        <p className="mt-2 text-sm leading-relaxed break-words text-muted">{errorMessage(error)}</p>
        <button
          type="button"
          onClick={() => reset()}
          className="btn-kinetic mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
