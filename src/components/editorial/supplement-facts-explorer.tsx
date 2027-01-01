import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";

interface LabelCheckStep {
  id: string;
  number: number;
  shortLabel: string;
  zone: "serving" | "form" | "seal";
  headline: string;
  summary: string;
  lookFor: string;
  avoid: string;
}

const STEPS: LabelCheckStep[] = [
  {
    id: "serving",
    number: 1,
    shortLabel: "Serving Size",
    zone: "serving",
    headline: "Check the capsule count first",
    summary:
      "Every number below the line is for 2 capsules combined—not 1. Divide by the serving size before comparing bottle price.",
    lookFor: "2 capsules = 1 serving (30 days total)",
    avoid: "Assuming 1 capsule equals the front-label dose",
  },
  {
    id: "form",
    number: 2,
    shortLabel: "Form & Real Dose",
    zone: "form",
    headline: "Read inside the parentheses",
    summary:
      "Parentheses show the exact form your body absorbs. Magnesium bisglycinate absorbs well; cheap oxide mostly passes through.",
    lookFor: "Named chelate (bisglycinate) + elemental mg",
    avoid: "Magnesium oxide or hidden 'buffered' blends",
  },
  {
    id: "seal",
    number: 3,
    shortLabel: "Blends & Seals",
    zone: "seal",
    headline: "Skip hidden blends, check for a seal",
    summary:
      "Proprietary blends hide individual ingredient weights. Look below the bar for an independent seal like USP, NSF, or IFOS.",
    lookFor: "USP Verified, NSF Certified, or IFOS 5-Star",
    avoid: "Vague 'Lab Tested' badges or proprietary blends",
  },
];

export function SupplementFactsExplorer() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = STEPS[stepIndex] ?? STEPS[0];
  const isLast = stepIndex === STEPS.length - 1;

  const rowStyle = (zone: LabelCheckStep["zone"]) =>
    current.zone === zone
      ? "bg-brand-50 ring-2 ring-brand-600/80 shadow-xs"
      : "opacity-55 hover:opacity-100 hover:bg-neutral-50";

  const checkBadge = (zone: LabelCheckStep["zone"], num: number) => {
    if (current.zone !== zone) return null;
    return (
      <span className="inline-flex shrink-0 items-center rounded-full bg-brand-900 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
        Check {num}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* 3 clean, single-line step tabs */}
      <nav aria-label="Label reading steps">
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STEPS.map((step, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  aria-current={active ? "step" : undefined}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                    active
                      ? "border-brand-700 bg-brand-900 text-white shadow-sm"
                      : done
                        ? "border-brand-200 bg-brand-50 text-brand-900 hover:border-brand-400"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                  }`}
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? "bg-white text-brand-900"
                        : done
                          ? "bg-brand-700 text-white"
                          : "bg-neutral-100 text-neutral-600"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? <Check className="size-3.5" strokeWidth={3} /> : step.number}
                  </span>
                  <span className="text-base font-semibold">{step.shortLabel}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Sample Supplement Facts Label */}
        <div className="rounded-3xl border-2 border-neutral-900 bg-white p-5 font-sans text-neutral-900 shadow-sm sm:p-6 lg:col-span-7">
          <div className="border-b-8 border-neutral-900 pb-3">
            <div className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Supplement Facts
            </div>
            <button
              type="button"
              onClick={() => setStepIndex(0)}
              className={`mt-3 flex w-full flex-wrap items-center justify-between gap-2 rounded-xl p-3 text-left text-sm font-semibold transition sm:text-base ${rowStyle("serving")}`}
            >
              <span className="inline-flex items-center gap-2">
                <span>Serving Size: 2 Capsules</span>
                {checkBadge("serving", 1)}
              </span>
              <span className="text-neutral-600">30 Servings</span>
            </button>
          </div>

          <div className="flex justify-between border-b-4 border-neutral-900 py-2 text-xs font-bold tracking-wide uppercase">
            <span>Amount Per Serving</span>
            <span>% Daily Value</span>
          </div>

          <div className="space-y-1.5 py-2">
            <button
              type="button"
              onClick={() => setStepIndex(1)}
              className={`w-full space-y-2 rounded-xl p-3 text-left text-sm transition sm:text-base ${rowStyle("form")}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span>
                    <strong className="font-bold">Magnesium</strong>{" "}
                    <span className="text-neutral-700">(as bisglycinate)</span>
                  </span>
                  {checkBadge("form", 2)}
                </span>
                <span className="shrink-0 font-bold whitespace-nowrap num">200 mg · 48%</span>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-neutral-200 pt-2">
                <span>
                  <strong className="font-bold">Vitamin D3</strong>{" "}
                  <span className="text-neutral-700">(as cholecalciferol)</span>
                </span>
                <span className="shrink-0 font-bold whitespace-nowrap num">50 mcg · 250%</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStepIndex(2)}
              className={`w-full space-y-2 rounded-xl border-t border-neutral-200 p-3 text-left text-sm transition ${rowStyle("seal")}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span className="font-bold">Calming Blend (hidden weights)</span>
                  {checkBadge("seal", 3)}
                </span>
                <span className="shrink-0 font-semibold num">150 mg †</span>
              </div>
              <div className="border-t border-neutral-200 pt-2 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                <strong className="text-neutral-900">Other Ingredients:</strong> Vegetable capsule,
                rice hulls.{" "}
                <span className="font-bold text-brand-700">[USP / NSF Verified]</span>
              </div>
            </button>
          </div>
        </div>

        {/* Clean, punchy explanation card with Look For vs Avoid */}
        <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-bold tracking-wider text-brand-800 uppercase">
                  Check {current.number} of {STEPS.length}
                </span>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-brand-600 transition-all duration-300"
                    style={{ width: `${(current.number / STEPS.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="mt-4 font-serif text-2xl leading-tight font-bold text-neutral-900 sm:text-[1.75rem]">
                {current.headline}
              </h3>

              <p className="mt-2.5 text-base leading-relaxed text-neutral-700">
                {current.summary}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-emerald-950">Look for: </span>
                    <span className="text-emerald-900">{current.lookFor}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-sm">
                  <X className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-amber-950">Avoid: </span>
                    <span className="text-amber-900">{current.avoid}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 flex items-center gap-3 border-t border-neutral-200 pt-5">
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={stepIndex === 0}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Back
            </button>

            {isLast ? (
              <div className="ml-auto flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStepIndex(0)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-neutral-300 px-3.5 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Replay
                </button>
                <a
                  href="#recommendations"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-brand-700 px-4 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  See vetted bottles
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.min(STEPS.length - 1, prev + 1))}
                className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-brand-900 px-5 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Next check
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
