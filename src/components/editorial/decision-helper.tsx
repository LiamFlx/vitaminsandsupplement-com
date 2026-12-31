import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { DECISION_OUTCOMES } from "@/lib/editorial/patterns";
import { OUTCOME_PRODUCTS } from "@/lib/editorial/guide-products";
import { AmazonProductLinks } from "./amazon-product-links";

type GoalOption = "sleep" | "d3" | "omega" | "women40";
type PriorityOption = "gentle" | "budget";

const GOALS: { id: GoalOption; label: string; hint: string }[] = [
  { id: "sleep", label: "Evening calm & magnesium", hint: "Muscle relaxation & steady sleep" },
  { id: "d3", label: "Vitamin D baseline", hint: "Immune & bone maintenance" },
  { id: "omega", label: "Omega-3 (EPA + DHA)", hint: "Cardiovascular & cognitive support" },
  { id: "women40", label: "Women's 40+ foundation", hint: "Midlife nutrient coverage" },
];

const PRIORITIES: { id: PriorityOption; label: string; hint: string }[] = [
  { id: "gentle", label: "Gentle digestion & purity", hint: "Chelated or rTG forms, minimal GI upset" },
  { id: "budget", label: "Best value per active dose", hint: "High elemental yield per dollar" },
];

function resolveOutcomeKey(goal: GoalOption, priority: PriorityOption): string {
  if (goal === "sleep") {
    return priority === "gentle" ? "sleep-gentle" : "sleep-budget";
  }
  if (goal === "d3") {
    return priority === "gentle" ? "energy-d3" : "energy-d3-budget";
  }
  if (goal === "omega") {
    return priority === "gentle" ? "cardio-omega" : "cardio-omega-budget";
  }
  return priority === "gentle" ? "women40-multi" : "women40-multi-budget";
}

export function DecisionHelper() {
  const [goal, setGoal] = useState<GoalOption>("sleep");
  const [priority, setPriority] = useState<PriorityOption>("gentle");

  const outcome = DECISION_OUTCOMES[resolveOutcomeKey(goal, priority)];

  return (
    <div className="glass-panel rounded-2xl border border-neutral-200/80 p-6 shadow-md sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Question 1 of 2
            </span>
            <h3 className="mt-1 font-serif text-lg font-bold text-neutral-900">
              Which nutrient pattern are you evaluating?
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {GOALS.map((item) => {
                const selected = goal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    aria-pressed={selected}
                    className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition-all duration-200 ${
                      selected
                        ? "border-primary-600 bg-primary-50/80 shadow-xs ring-1 ring-primary-600"
                        : "border-line bg-surface hover:-translate-y-0.5 hover:border-neutral-300"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-neutral-900">{item.label}</div>
                      <div className="mt-0.5 text-xs text-neutral-500">{item.hint}</div>
                    </div>
                    {selected && (
                      <Check className="mt-0.5 size-4 shrink-0 text-primary-700" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
              Question 2 of 2
            </span>
            <h3 className="mt-1 font-serif text-lg font-bold text-neutral-900">
              What is your main label priority?
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {PRIORITIES.map((item) => {
                const selected = priority === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPriority(item.id)}
                    aria-pressed={selected}
                    className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition-all duration-200 ${
                      selected
                        ? "border-primary-600 bg-primary-50/80 shadow-xs ring-1 ring-primary-600"
                        : "border-line bg-surface hover:-translate-y-0.5 hover:border-neutral-300"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-neutral-900">{item.label}</div>
                      <div className="mt-0.5 text-xs text-neutral-500">{item.hint}</div>
                    </div>
                    {selected && (
                      <Check className="mt-0.5 size-4 shrink-0 text-primary-700" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          key={outcome.id}
          className="animate-panel-enter flex flex-col justify-between rounded-xl border border-primary-200 bg-primary-50/60 p-5 lg:col-span-5"
        >
          <div>
            <span className="inline-block rounded-full bg-primary-100 px-2.5 py-0.5 text-[11px] font-semibold text-primary-800">
              Suggested Label Pattern
            </span>
            <h4 className="mt-2.5 font-serif text-xl font-bold text-neutral-900">
              {outcome.title}
            </h4>
            <p className="mt-1 text-xs font-medium text-primary-800">{outcome.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">{outcome.explanation}</p>

            <dl className="mt-4 space-y-2 border-t border-primary-200/70 pt-3 text-xs">
              <div>
                <dt className="font-semibold text-neutral-900">Form to verify on label:</dt>
                <dd className="text-neutral-700">{outcome.formToLookFor}</dd>
              </div>
              <div>
                <dt className="font-semibold text-neutral-900">Practical starting note:</dt>
                <dd className="text-neutral-700">{outcome.doseNote}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <AmazonProductLinks
              asins={OUTCOME_PRODUCTS[outcome.id] ?? []}
              heading="A label to check against this pattern"
            />
            <Link
              to="/guides/$slug"
              params={{ slug: outcome.guideSlug }}
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Read the full guide first
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
