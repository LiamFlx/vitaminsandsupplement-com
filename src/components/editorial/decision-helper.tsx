import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Heart,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag,
} from "lucide-react";
import { DECISION_OUTCOMES } from "@/lib/editorial/patterns";
import { OUTCOME_PRODUCTS, PRICES_AS_OF, getLinkedProducts } from "@/lib/editorial/guide-products";

type GoalOption = "sleep" | "d3" | "omega" | "women40";
type PriorityOption = "gentle" | "budget";
type Step = 1 | 2 | 3;

const GOALS: {
  id: GoalOption;
  label: string;
  hint: string;
  Icon: typeof Moon;
}[] = [
  {
    id: "sleep",
    label: "Sleep & Calm",
    hint: "Magnesium for relaxation",
    Icon: Moon,
  },
  {
    id: "d3",
    label: "Vitamin D & Immunity",
    hint: "Daily bone & immune baseline",
    Icon: Sun,
  },
  {
    id: "omega",
    label: "Heart & Focus",
    hint: "Omega-3 (EPA + DHA)",
    Icon: Heart,
  },
  {
    id: "women40",
    label: "Women's 40+ Daily",
    hint: "Balanced everyday multi",
    Icon: Sparkles,
  },
];

const PRIORITIES: {
  id: PriorityOption;
  label: string;
  hint: string;
  Icon: typeof ShieldCheck;
}[] = [
  {
    id: "gentle",
    label: "Gentle & Clean",
    hint: "Easy on digestion, minimal fillers",
    Icon: ShieldCheck,
  },
  {
    id: "budget",
    label: "Best Value",
    hint: "Lowest cost per effective dose",
    Icon: Tag,
  },
];

function resolveOutcomeKey(goal: GoalOption, priority: PriorityOption): string {
  if (goal === "sleep") return priority === "gentle" ? "sleep-gentle" : "sleep-budget";
  if (goal === "d3") return priority === "gentle" ? "energy-d3" : "energy-d3-budget";
  if (goal === "omega") return priority === "gentle" ? "cardio-omega" : "cardio-omega-budget";
  return priority === "gentle" ? "women40-multi" : "women40-multi-budget";
}

export function DecisionHelper() {
  const [step, setStep] = useState<Step>(1);
  const [goal, setGoal] = useState<GoalOption>("sleep");
  const [priority, setPriority] = useState<PriorityOption>("gentle");

  const activeGoal = GOALS.find((g) => g.id === goal) ?? GOALS[0];
  const activePriority = PRIORITIES.find((p) => p.id === priority) ?? PRIORITIES[0];
  const outcome = DECISION_OUTCOMES[resolveOutcomeKey(goal, priority)];
  const products = getLinkedProducts(OUTCOME_PRODUCTS[outcome.id] ?? []);

  function pickGoal(next: GoalOption) {
    setGoal(next);
    setStep(2);
  }

  function pickPriority(next: PriorityOption) {
    setPriority(next);
    setStep(3);
  }

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-neutral-200/90 bg-white p-5 shadow-md sm:p-10">
      {/* Simple 3-step progress bar */}
      <nav
        aria-label="Finder steps"
        className="mb-7 flex items-center justify-between gap-2 border-b border-neutral-200 pb-5"
      >
        <ol className="flex flex-wrap items-center gap-2 sm:gap-3">
          {[
            { num: 1 as const, label: "Goal" },
            { num: 2 as const, label: "Priority" },
            { num: 3 as const, label: "Your Match" },
          ].map((item, idx) => {
            const isCurrent = step === item.num;
            const isDone = step > item.num;
            const canClick = item.num < step;
            return (
              <li key={item.num} className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(item.num)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                    isCurrent
                      ? "bg-brand-900 text-white shadow-xs"
                      : isDone
                        ? "bg-brand-50 text-brand-800 hover:bg-brand-100"
                        : "bg-neutral-100 text-neutral-400"
                  } ${canClick ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                    {isDone ? <Check className="size-3.5" strokeWidth={3} /> : item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
                {idx < 2 && (
                  <span className="text-neutral-300" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Start over</span>
          </button>
        )}
      </nav>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <h3 className="font-serif text-2xl font-bold text-neutral-900 sm:text-[1.75rem]">
              1. What are you shopping for?
            </h3>
            <p className="mt-1.5 text-base text-neutral-600">Tap one option to continue.</p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {GOALS.map((item) => {
                const Icon = item.Icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => pickGoal(item.id)}
                    className="group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 text-left transition hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-50/50 hover:shadow-sm"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs ring-1 ring-neutral-200/80 transition group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-bold text-neutral-900">{item.label}</div>
                      <div className="mt-0.5 text-sm text-neutral-600">{item.hint}</div>
                    </div>
                    <ArrowRight
                      className="size-5 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <div className="mb-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {activeGoal.label}
              </button>
            </div>

            <h3 className="font-serif text-2xl font-bold text-neutral-900 sm:text-[1.75rem]">
              2. What matters most to you?
            </h3>
            <p className="mt-1.5 text-base text-neutral-600">
              Choose one to see the best form and bottles.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PRIORITIES.map((item) => {
                const Icon = item.Icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => pickPriority(item.id)}
                    className="group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 text-left transition hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-50/50 hover:shadow-sm"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs ring-1 ring-neutral-200/80 transition group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-lg font-bold text-neutral-900">{item.label}</div>
                      <div className="mt-1 text-sm text-neutral-600">{item.hint}</div>
                    </div>
                    <ArrowRight
                      className="size-5 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            {/* Selection summary pills */}
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 font-medium text-neutral-700 transition hover:bg-neutral-200"
              >
                {activeGoal.label}
              </button>
              <span className="text-neutral-400">+</span>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 font-medium text-neutral-700 transition hover:bg-neutral-200"
              >
                {activePriority.label}
              </button>
            </div>

            {/* Crisp, zero-jargon form recommendation */}
            <div className="mt-5 rounded-2xl border border-brand-200 bg-brand-50/70 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider text-brand-800 uppercase">
                  Best Form for You
                </span>
                <span className="rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200">
                  Check: {outcome.formToLookFor}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-neutral-900 sm:text-3xl">
                {outcome.title}
              </h3>
              <p className="mt-1.5 text-base text-neutral-700">{outcome.subtitle}.</p>
            </div>

            {/* Clean, readable Amazon bottle cards */}
            {products.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-bold text-neutral-900">
                  Top bottles matching this form
                </p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {products.map((p, idx) => (
                    <a
                      key={p.id}
                      href={p.url}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="group flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="size-16 shrink-0 rounded-xl bg-neutral-50 object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                              {p.brand}
                            </p>
                            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-800">
                              {idx === 0 ? "Top match" : "Alternative"}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-sm leading-snug font-semibold text-neutral-900 group-hover:text-brand-700">
                            {p.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                        <span className="text-lg font-extrabold text-neutral-900 num">
                          {p.price !== null ? `$${p.price.toFixed(2)}` : "See Amazon"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-brand-700">
                          Check price on Amazon
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5 text-sm">
              <p className="text-xs text-neutral-500">
                Affiliate links · Prices as of {PRICES_AS_OF}
              </p>
              <Link
                to="/guides/$slug"
                params={{ slug: outcome.guideSlug }}
                className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:text-brand-800 hover:underline"
              >
                Read the full guide
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
