import { useState } from "react";
import { AlertCircle, ArrowRight, Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { FACTS_PANEL_STEPS } from "@/lib/editorial/patterns";

const TOTAL = FACTS_PANEL_STEPS.length;

export function SupplementFactsExplorer() {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = FACTS_PANEL_STEPS[stepIndex] ?? FACTS_PANEL_STEPS[0];
  const isLast = stepIndex === TOTAL - 1;

  // Row-level styling: the active zone gets a solid tint, a left bar and a visible step tag.
  const rowClass = (zone: string) =>
    currentStep.highlightZone === zone
      ? "bg-primary-50 shadow-[inset_4px_0_0_var(--color-primary-600)]"
      : "hover:bg-neutral-50 focus-visible:bg-neutral-50";

  const stepTag = (zone: string) => {
    const step = FACTS_PANEL_STEPS.find((s) => s.highlightZone === zone);
    if (!step || currentStep.highlightZone !== zone) return null;
    return (
      <span className="ml-2 inline-flex shrink-0 items-center rounded-full bg-primary-700 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
        Step {step.stepNumber}
      </span>
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Step rail: every step is visible and shows its state */}
      <nav aria-label="Label reading steps" className="lg:col-span-12">
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {FACTS_PANEL_STEPS.map((step, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  aria-current={active ? "step" : undefined}
                  className={`group flex h-full w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                    active
                      ? "border-primary-600 bg-primary-700 text-white shadow-sm"
                      : done
                        ? "border-primary-200 bg-primary-50 text-primary-900 hover:border-primary-400"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                  }`}
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? "bg-white text-primary-700"
                        : done
                          ? "bg-primary-700 text-white"
                          : "bg-neutral-100 text-neutral-600"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? <Check className="size-3.5" strokeWidth={3} /> : step.stepNumber}
                  </span>
                  <span className="text-sm leading-tight font-semibold">{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* The sample label */}
      <div className="min-w-0 rounded-2xl border-2 border-neutral-900 bg-white p-5 font-sans text-neutral-900 shadow-sm lg:col-span-7">
        <div className="border-b-8 border-neutral-900 pb-2">
          <div className="text-2xl font-extrabold tracking-tight">Supplement Facts</div>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            className={`mt-2 flex w-full items-center justify-between rounded-md p-2 text-left text-sm font-semibold transition-colors ${rowClass("serving")}`}
          >
            <span>
              Serving Size: 2 Capsules
              {stepTag("serving")}
            </span>
            <span>Servings Per Container: 30</span>
          </button>
        </div>

        <div className="flex justify-between border-b-4 border-neutral-900 py-2 text-xs font-bold">
          <span>Amount Per Serving</span>
          <span>% Daily Value</span>
        </div>

        <div className="divide-y divide-neutral-300 text-sm">
          <button
            type="button"
            onClick={() => setStepIndex(1)}
            className={`flex w-full flex-wrap items-start justify-between gap-x-3 gap-y-1 rounded-md p-2.5 text-left transition-colors ${rowClass("form")}`}
          >
            <span>
              <span className="font-bold">Magnesium</span>{" "}
              <span className="text-neutral-700">(as magnesium bisglycinate)</span>
              {stepTag("form")}
            </span>
            <span className="ml-auto shrink-0 text-right font-semibold whitespace-nowrap num">
              <span className="mr-3">200 mg</span>
              <span>48%</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setStepIndex(2)}
            className={`flex w-full flex-wrap items-start justify-between gap-x-3 gap-y-1 rounded-md p-2.5 text-left transition-colors ${rowClass("dose")}`}
          >
            <span>
              <span className="font-bold">Vitamin D3</span>{" "}
              <span className="text-neutral-700">(as cholecalciferol)</span>
              {stepTag("dose")}
            </span>
            <span className="ml-auto shrink-0 text-right font-semibold whitespace-nowrap num">
              <span className="mr-3">50 mcg (2,000 IU)</span>
              <span>250%</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setStepIndex(3)}
            className={`block w-full rounded-md p-2.5 text-left transition-colors ${rowClass("blend")}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span>
                <span className="font-bold">Calming Herbal Blend</span>
                {stepTag("blend")}
              </span>
              <span className="shrink-0 font-semibold num">150 mg †</span>
            </span>
            <span className="mt-0.5 block text-xs text-neutral-600">
              L-Theanine, Chamomile Flower Extract, Lemon Balm Leaf
            </span>
          </button>
        </div>

        <div className="mt-1 border-t-4 border-neutral-900 pt-2 text-xs text-neutral-600">
          † Daily Value not established.
        </div>

        <button
          type="button"
          onClick={() => setStepIndex(4)}
          className={`mt-2 block w-full rounded-md border-t border-neutral-200 p-2.5 text-left text-xs leading-relaxed text-neutral-700 transition-colors ${rowClass("other")}`}
        >
          <span className="font-bold text-neutral-900">Other Ingredients:</span> Hypromellose
          (vegetable capsule), rice hulls, ascorbyl palmitate.{" "}
          <span className="font-semibold text-primary-700">
            [Independently USP / Batch COA Verified]
          </span>
          {stepTag("other")}
        </button>
      </div>

      {/* Explanation for the active step */}
      <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm lg:col-span-5 lg:sticky lg:top-24">
        <div aria-live="polite" key={currentStep.id} className="animate-panel-enter">
          <p className="text-xs font-bold tracking-wider text-primary-700 uppercase">
            Step {currentStep.stepNumber} of {TOTAL} · {currentStep.label}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight font-bold text-neutral-900">
            {currentStep.headline}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
            {currentStep.explanation}
          </p>

          <div className="mt-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p>
              <span className="font-semibold">Watch out: </span>
              {currentStep.watchOut}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-neutral-200 pt-5">
          <button
            type="button"
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back
          </button>

          {isLast ? (
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStepIndex(0)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Start over
              </button>
              <a
                href="#catalog"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
              >
                Compare verified bottles
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.min(TOTAL - 1, prev + 1))}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
            >
              Next step
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
