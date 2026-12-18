import { useState } from "react";
import { ChevronLeft, ChevronRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { FACTS_PANEL_STEPS } from "@/lib/editorial/patterns";

export function SupplementFactsExplorer() {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = FACTS_PANEL_STEPS[stepIndex] ?? FACTS_PANEL_STEPS[0];

  const zoneClass = (zone: string) =>
    currentStep.highlightZone === zone
      ? "bg-primary-50 ring-2 ring-primary-500 rounded-md transition-colors"
      : "hover:bg-neutral-50 rounded-md transition-colors";

  return (
    <div className="glass-panel rounded-2xl border border-neutral-200/80 p-5 shadow-md sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
            Interactive Label Walkthrough
          </span>
          <h3 className="mt-0.5 font-serif text-xl font-bold text-neutral-900">
            Step through a sample Supplement Facts panel
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {FACTS_PANEL_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              aria-pressed={idx === stepIndex}
              className={`h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
                idx === stepIndex
                  ? "bg-primary-600 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {step.stepNumber}. {step.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Sample FDA-style Supplement Facts Box */}
        <div className="min-w-0 rounded-xl border-2 border-neutral-900 bg-white p-4 font-sans text-neutral-900 lg:col-span-6">
          <div className="border-b-8 border-neutral-900 pb-2">
            <div className="text-2xl font-extrabold tracking-tight">Supplement Facts</div>
            <button
              type="button"
              onClick={() => setStepIndex(0)}
              className={`mt-1.5 block w-full p-1.5 text-left text-xs ${zoneClass("serving")}`}
            >
              <div className="flex justify-between font-semibold">
                <span>Serving Size: 2 Capsules</span>
                <span>Servings Per Container: 30</span>
              </div>
            </button>
          </div>

          <div className="flex justify-between border-b-4 border-neutral-900 py-1.5 text-[11px] font-bold">
            <span>Amount Per Serving</span>
            <span>% Daily Value</span>
          </div>

          <div className="divide-y divide-neutral-300 text-xs">
            <button
              type="button"
              onClick={() => setStepIndex(1)}
              className={`flex w-full items-start justify-between gap-2 p-2 text-left ${zoneClass("form")}`}
            >
              <div>
                <span className="font-bold">Magnesium</span>{" "}
                <span className="text-neutral-700">(as magnesium bisglycinate)</span>
              </div>
              <div className="shrink-0 text-right font-semibold num">
                <span className="mr-3">200 mg</span>
                <span>48%</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStepIndex(2)}
              className={`flex w-full items-start justify-between gap-2 p-2 text-left ${zoneClass("dose")}`}
            >
              <div>
                <span className="font-bold">Vitamin D3</span>{" "}
                <span className="text-neutral-700">(as cholecalciferol)</span>
              </div>
              <div className="shrink-0 text-right font-semibold num">
                <span className="mr-3">50 mcg (2,000 IU)</span>
                <span>250%</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStepIndex(3)}
              className={`block w-full p-2 text-left ${zoneClass("blend")}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold">Calming Herbal Blend</span>
                <span className="shrink-0 font-semibold num">150 mg †</span>
              </div>
              <p className="mt-0.5 text-[11px] text-neutral-600">
                L-Theanine, Chamomile Flower Extract, Lemon Balm Leaf
              </p>
            </button>
          </div>

          <div className="mt-1 border-t-4 border-neutral-900 pt-2 text-[11px] text-neutral-600">
            † Daily Value not established.
          </div>

          <button
            type="button"
            onClick={() => setStepIndex(4)}
            className={`mt-2 block w-full border-t border-neutral-200 p-2 text-left text-[11px] text-neutral-700 ${zoneClass("other")}`}
          >
            <span className="font-bold text-neutral-900">Other Ingredients:</span> Hypromellose
            (vegetable capsule), rice hulls, ascorbyl palmitate.{" "}
            <span className="font-semibold text-primary-700">
              [Independently USP / Batch COA Verified]
            </span>
          </button>
        </div>

        {/* Step Explanation Card */}
        <div
          key={currentStep.id}
          className="animate-panel-enter flex flex-col justify-between rounded-xl border border-line bg-neutral-50/80 p-5 lg:col-span-6"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-primary-700">
              <span>
                Step {currentStep.stepNumber} of {FACTS_PANEL_STEPS.length} · {currentStep.label}
              </span>
              <span className="text-[11px] text-neutral-500 num">
                {Math.round((currentStep.stepNumber / FACTS_PANEL_STEPS.length) * 100)}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-300"
                style={{
                  width: `${(currentStep.stepNumber / FACTS_PANEL_STEPS.length) * 100}%`,
                }}
              />
            </div>
            <h4 className="mt-2 font-serif text-xl font-bold text-neutral-900">
              {currentStep.headline}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              {currentStep.explanation}
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
              <div>
                <span className="font-semibold">What to watch out for: </span>
                {currentStep.watchOut}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
              <CheckCircle2 className="size-3.5 text-primary-600" aria-hidden="true" />
              <span>Click any row on the label or use the buttons below to step through.</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <button
              type="button"
              onClick={() =>
                setStepIndex((prev) =>
                  prev === 0 ? FACTS_PANEL_STEPS.length - 1 : prev - 1
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-surface px-3.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
            >
              <ChevronLeft className="size-3.5" />
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setStepIndex((prev) => (prev + 1) % FACTS_PANEL_STEPS.length)
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-700"
            >
              Next step
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
