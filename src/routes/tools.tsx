import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Droplets, Scale } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

const TOOLS_TITLE = "Supplement Label Math Calculators: Elemental Dose, IU to mcg & EPA+DHA";
const TOOLS_DESCRIPTION =
  "Free supplement label calculators: convert Vitamin D/A/E between IU and mcg, calculate elemental magnesium or calcium yield and cost per 100 mg, and check fish oil EPA+DHA purity.";

export const Route = createFileRoute("/tools")({
  head: () =>
    seoHead({
      title: TOOLS_TITLE,
      description: TOOLS_DESCRIPTION,
      path: "/tools",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/tools",
          name: TOOLS_TITLE,
          description: TOOLS_DESCRIPTION,
          type: "WebPage",
        }),
        breadcrumbLd("/tools", [["Label Math Tools", "/tools"]]),
      ],
    }),
  component: ToolsPage,
});

const MINERAL_FORMS = [
  { id: "mag-glycinate", label: "Magnesium Bisglycinate", pct: 14.1, note: "Gentle, ~14.1% elemental" },
  { id: "mag-citrate", label: "Magnesium Citrate", pct: 16.2, note: "Soluble, ~16.2% elemental" },
  { id: "mag-malate", label: "Magnesium Malate", pct: 15.0, note: "Daytime option, ~15% elemental" },
  { id: "mag-threonate", label: "Magnesium L-Threonate", pct: 7.2, note: "2,000 mg ≈ 144 mg elemental (~7.2%)" },
  { id: "mag-oxide", label: "Magnesium Oxide", pct: 60.3, note: "High % by weight (~60%), but ~4% absorbed" },
  { id: "cal-citrate", label: "Calcium Citrate", pct: 21.1, note: "Absorbs without food, ~21.1% elemental" },
  { id: "cal-carbonate", label: "Calcium Carbonate", pct: 40.0, note: "Needs stomach acid / food, ~40% elemental" },
] as const;

const VITAMIN_CONVERSIONS = [
  { id: "vit-d", label: "Vitamin D3 / D2", iuPerUnit: 40, unit: "mcg", hint: "1 mcg = 40 IU (25 mcg = 1,000 IU)" },
  { id: "vit-a", label: "Vitamin A (Retinol)", iuPerUnit: 3.3333, unit: "mcg RAE", hint: "1 mcg RAE = 3.33 IU retinol" },
  { id: "vit-e-nat", label: "Vitamin E (Natural d-alpha)", iuPerUnit: 1.49, unit: "mg", hint: "1 mg d-alpha-tocopherol = 1.49 IU" },
  { id: "vit-e-syn", label: "Vitamin E (Synthetic dl-alpha)", iuPerUnit: 2.22, unit: "mg", hint: "1 mg dl-alpha-tocopherol = 2.22 IU" },
] as const;

function safeNum(val: string, fallback = 0): number {
  const n = Number.parseFloat(val);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function ElementalMineralCalculator() {
  const [formId, setFormId] = useState<string>("mag-glycinate");
  const [compoundMg, setCompoundMg] = useState("1420");
  const [servings, setServings] = useState("60");
  const [price, setPrice] = useState("23.99");

  const form = MINERAL_FORMS.find((f) => f.id === formId) ?? MINERAL_FORMS[0];
  const comp = safeNum(compoundMg);
  const srv = safeNum(servings);
  const prc = safeNum(price);

  const elementalPerServing = (comp * form.pct) / 100;
  const totalElementalGrams = (elementalPerServing * srv) / 1000;
  const totalElementalMg = elementalPerServing * srv;
  const costPer100Mg = totalElementalMg > 0 ? (prc / totalElementalMg) * 100 : 0;

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
          <Scale className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-neutral-900">
            1. Elemental Mineral &amp; Value Calculator
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Check true elemental yield when a front label lists compound weight, and compare cost per
            100 mg of elemental mineral.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Chemical Form
            </span>
            <select
              value={formId}
              onChange={(e) => setFormId(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-medium text-neutral-900 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              {MINERAL_FORMS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label} ({f.pct}% elemental)
                </option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-neutral-500">{form.note}</span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Compound Weight / Serving (mg)
            </span>
            <input
              type="number"
              min="0"
              step="10"
              value={compoundMg}
              onChange={(e) => setCompoundMg(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Servings per Bottle
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Bottle Price (USD)
            </span>
            <input
              type="number"
              min="0"
              step="0.5"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/60 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-brand-800 uppercase">
                Estimated Elemental Yield / Serving
              </p>
              <p className="mt-1 font-serif text-3xl font-bold text-neutral-900 num">
                {elementalPerServing.toFixed(0)} mg
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-brand-200/70 pt-3 text-sm">
              <div>
                <p className="text-xs text-neutral-600">Total per bottle</p>
                <p className="font-bold text-neutral-900 num">{totalElementalGrams.toFixed(1)} g</p>
              </div>
              <div>
                <p className="text-xs text-neutral-600">Cost / 100 mg elemental</p>
                <p className="font-bold text-brand-800 num">${costPer100Mg.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <Link
            to="/guides/$slug"
            params={{ slug: "magnesium-forms" }}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
          >
            Read Magnesium Forms guide <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function VitaminUnitConverter() {
  const [vitId, setVitId] = useState<string>("vit-d");
  const [direction, setDirection] = useState<"iu-to-unit" | "unit-to-iu">("iu-to-unit");
  const [amount, setAmount] = useState("2000");

  const vit = VITAMIN_CONVERSIONS.find((v) => v.id === vitId) ?? VITAMIN_CONVERSIONS[0];
  const val = safeNum(amount);
  const result = direction === "iu-to-unit" ? val / vit.iuPerUnit : val * vit.iuPerUnit;

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
          <Calculator className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-neutral-900">
            2. Vitamin IU ↔ mcg / mg Converter
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            FDA Supplement Facts panels now lead with mcg or mg instead of IU. Convert between both
            units instantly.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Nutrient
            </span>
            <select
              value={vitId}
              onChange={(e) => setVitId(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-medium text-neutral-900 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              {VITAMIN_CONVERSIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-neutral-500">{vit.hint}</span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Direction
            </span>
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as typeof direction)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-medium text-neutral-900 focus:border-brand-500 focus:bg-white focus:outline-none"
            >
              <option value="iu-to-unit">IU → {vit.unit}</option>
              <option value="unit-to-iu">{vit.unit} → IU</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Amount ({direction === "iu-to-unit" ? "IU" : vit.unit})
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/60 p-5 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-800 uppercase">
              Converted Value
            </p>
            <p className="mt-1 font-serif text-3xl font-bold text-neutral-900 num">
              {direction === "iu-to-unit"
                ? `${result.toFixed(1)} ${vit.unit}`
                : `${Math.round(result).toLocaleString()} IU`}
            </p>
          </div>
          <Link
            to="/guides/$slug"
            params={{ slug: "vitamin-d3" }}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
          >
            Read Vitamin D3 guide <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FishOilPurityCalculator() {
  const [totalOil, setTotalOil] = useState("1000");
  const [epa, setEpa] = useState("500");
  const [dha, setDha] = useState("250");
  const [servings, setServings] = useState("90");
  const [price, setPrice] = useState("29.21");

  const oil = safeNum(totalOil);
  const active = safeNum(epa) + safeNum(dha);
  const pct = oil > 0 ? (active / oil) * 100 : 0;
  const totalActiveMg = active * safeNum(servings);
  const costPer1000Mg = totalActiveMg > 0 ? (safeNum(price) / totalActiveMg) * 1000 : 0;

  const verdict =
    pct >= 60
      ? "Concentrated (≥ 60% active EPA + DHA)"
      : pct >= 40
        ? "Moderate concentration (40–59%)"
        : "Low concentration (< 40% — mostly filler oil)";

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
          <Droplets className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-neutral-900">
            3. Omega-3 Concentration &amp; Cost Calculator
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Ignore &ldquo;1,000 mg Fish Oil&rdquo; on the front. Check what percentage is actually
            EPA + DHA and what you pay per 1,000 mg of active omega-3s.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Total Fish Oil (mg)
            </span>
            <input
              type="number"
              min="0"
              value={totalOil}
              onChange={(e) => setTotalOil(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              EPA (mg)
            </span>
            <input
              type="number"
              min="0"
              value={epa}
              onChange={(e) => setEpa(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              DHA (mg)
            </span>
            <input
              type="number"
              min="0"
              value={dha}
              onChange={(e) => setDha(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="block sm:col-span-1">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Servings
            </span>
            <input
              type="number"
              min="1"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-semibold tracking-wider text-neutral-600 uppercase">
              Bottle Price (USD)
            </span>
            <input
              type="number"
              min="0"
              step="0.5"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900 num focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/60 p-5 lg:col-span-5">
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-brand-800 uppercase">
                Active EPA + DHA / Serving
              </p>
              <p className="mt-1 font-serif text-3xl font-bold text-neutral-900 num">
                {active.toFixed(0)} mg ({pct.toFixed(0)}%)
              </p>
              <p className="mt-1 text-xs font-medium text-neutral-700">{verdict}</p>
            </div>
            <div className="border-t border-brand-200/70 pt-3 text-sm">
              <p className="text-xs text-neutral-600">Cost per 1,000 mg EPA + DHA</p>
              <p className="font-bold text-brand-800 num">${costPer1000Mg.toFixed(2)}</p>
            </div>
          </div>
          <Link
            to="/guides/$slug"
            params={{ slug: "omega-3-labels" }}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
          >
            Read Omega-3 Labels guide <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ToolsPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Interactive Calculators"
        title={
          <>
            Supplement <em>label math.</em>
          </>
        }
        lead="Run the numbers on any Supplement Facts panel before comparing bottle prices: elemental mineral yield, IU-to-mcg conversions, and EPA + DHA concentration."
        background={{
          src: "/images/sage-waves-bg.jpg",
          alt: "Soft sage waves",
          caption: "Compare active yield, not front-label weight",
        }}
      />

      <div className="editorial-container space-y-8 py-12">
        <ElementalMineralCalculator />
        <VitaminUnitConverter />
        <FishOilPurityCalculator />
      </div>
    </SiteShell>
  );
}
