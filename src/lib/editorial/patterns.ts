import type { CategoryId } from "./guides";

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  description: string;
  focusLabel: string;
  defaultSearchQuery: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "minerals",
    name: "Minerals",
    description:
      "Elemental yield, chelated vs. salt forms, and digestive tolerance for magnesium and core minerals.",
    focusLabel: "Check parenthetical form & elemental mg",
    defaultSearchQuery: "magnesium glycinate unbuffered third party tested",
  },
  {
    id: "fat-soluble-vitamins",
    name: "Fat-Soluble Vitamins",
    description:
      "Vitamin D3 conversions (mcg to IU), carrier oils, and when pairing with Vitamin K2 (MK-7) makes sense.",
    focusLabel: "Verify mcg/IU & oil carrier",
    defaultSearchQuery: "vitamin D3 2000 IU softgels USP verified",
  },
  {
    id: "omega-fatty-acids",
    name: "Omega Fatty Acids",
    description:
      "Reading past 'Total Fish Oil' to compare real EPA + DHA, triglyceride vs. ethyl ester forms, and freshness.",
    focusLabel: "Add EPA + DHA, check IFOS",
    defaultSearchQuery: "omega 3 fish oil triglyceride IFOS certified",
  },
  {
    id: "daily-foundations",
    name: "Daily Foundations",
    description:
      "Thoughtful multivitamin patterns for women over 40—balancing iron status, B12, and realistic dosing.",
    focusLabel: "Skip megadoses & proprietary blends",
    defaultSearchQuery: "womens multivitamin 40 plus third party tested",
  },
  {
    id: "label-literacy",
    name: "Label Literacy",
    description:
      "Step-by-step Supplement Facts reading, proprietary blend traps, and what USP/NSF seals actually verify.",
    focusLabel: "Read panels before buying",
    defaultSearchQuery: "USP verified supplements",
  },
];

export interface PatternCardData {
  id: string;
  badge: string;
  title: string;
  patternSummary: string;
  labelRules: string[];
  guideSlug: string;
  searchQuery: string;
  buttonLabel: string;
}

export const HOMEPAGE_PATTERN_CARDS: PatternCardData[] = [
  {
    id: "magnesium-glycinate",
    badge: "Mineral Pattern",
    title: "Unbuffered Magnesium Glycinate",
    patternSummary:
      "100% chelated bisglycinate with zero magnesium oxide filler, clearly stating elemental magnesium per 2-capsule serving.",
    labelRules: [
      "Parentheses list only magnesium bisglycinate / glycinate",
      "200–240 mg elemental magnesium per serving",
      "Third-party tested (USP, NSF, or published COA)",
    ],
    guideSlug: "magnesium-forms",
    searchQuery: "magnesium glycinate unbuffered third party tested",
    buttonLabel: "Search pattern on Amazon",
  },
  {
    id: "d3-k2-oil",
    badge: "Fat-Soluble Pattern",
    title: "Vitamin D3 (50 mcg / 2,000 IU) in Oil",
    patternSummary:
      "Cholecalciferol suspended in olive or MCT oil—optionally paired with 90–100 mcg all-trans MK-7 for calcium-routing support.",
    labelRules: [
      "50 mcg (2,000 IU) cholecalciferol (D3)",
      "Oil softgel (olive or MCT) for reliable absorption",
      "No synthetic dyes; independent potency verification",
    ],
    guideSlug: "vitamin-d3",
    searchQuery: "vitamin D3 2000 IU K2 MK-7 softgels third party tested",
    buttonLabel: "Search pattern on Amazon",
  },
  {
    id: "omega-3-rtg",
    badge: "Omega-3 Pattern",
    title: "Concentrated rTG Omega-3 (EPA + DHA)",
    patternSummary:
      "Re-esterified triglyceride fish oil (or algal oil) delivering at least 600–1,000 mg combined EPA + DHA per serving.",
    labelRules: [
      "EPA + DHA sum is >= 60% of total fish oil weight",
      "Triglyceride (rTG) or algal form, not just 'fish oil'",
      "IFOS 5-star or USP batch purity & oxidation testing",
    ],
    guideSlug: "omega-3-labels",
    searchQuery: "omega 3 fish oil triglyceride IFOS certified EPA DHA",
    buttonLabel: "Search pattern on Amazon",
  },
];

export interface FactsPanelStep {
  id: string;
  stepNumber: number;
  label: string;
  highlightZone: "serving" | "form" | "dose" | "blend" | "other";
  headline: string;
  explanation: string;
  watchOut: string;
}

export const FACTS_PANEL_STEPS: FactsPanelStep[] = [
  {
    id: "serving",
    stepNumber: 1,
    label: "Serving Size",
    highlightZone: "serving",
    headline: "Check the capsule count before reading any milligrams",
    explanation:
      "Here the serving size is 2 Capsules, with 30 servings per container. Every number below this line is for 2 capsules combined—not 1.",
    watchOut: "Front labels often highlight '200 mg' while requiring 2–3 capsules to deliver it.",
  },
  {
    id: "form",
    stepNumber: 2,
    label: "Chemical Form",
    highlightZone: "form",
    headline: "Read inside the parentheses next to the nutrient",
    explanation:
      "The parentheses tell you what the mineral is bound to: 'Magnesium (as magnesium bisglycinate)'. Single-form chelates are predictable; comma-separated lists often hide cheaper oxide.",
    watchOut: "If you see 'magnesium oxide' first in parentheses, most of the dose is poorly absorbed oxide.",
  },
  {
    id: "dose",
    stepNumber: 3,
    label: "Elemental Dose & % DV",
    highlightZone: "dose",
    headline: "Confirm elemental yield and realistic % Daily Value",
    explanation:
      "200 mg (48% DV) refers to elemental magnesium—the actual mineral weight your body absorbs—not the 1,400+ mg of total glycinate compound.",
    watchOut: "For vitamins, 5,000% DV is rarely better than 100% DV and can skew lab tests (like high-dose biotin).",
  },
  {
    id: "blend",
    stepNumber: 4,
    label: "Proprietary Blends",
    highlightZone: "blend",
    headline: "Avoid hidden totals when exact dosing matters",
    explanation:
      "A 'Calming Herbal Blend — 150 mg †' lists ingredients without individual weights. The † symbol means no Daily Value is established.",
    watchOut: "Blends let brands put 145 mg of a cheap filler herb and 5 mg of the headline ingredient.",
  },
  {
    id: "other",
    stepNumber: 5,
    label: "Other Ingredients & Seals",
    highlightZone: "other",
    headline: "Scan below the thick bar for fillers and testing",
    explanation:
      "Check 'Other Ingredients' for allergens, dyes, or titanium dioxide, and look for an independent seal (USP, NSF, IFOS) rather than generic 'Lab Tested' badges.",
    watchOut: "'GMP Certified' only means the factory meets baseline FDA manufacturing law.",
  },
];

export interface MagnesiumComparisonRow {
  form: string;
  elementalPct: string;
  absorption: string;
  giTolerance: string;
  typicalUse: string;
  costPerDose: string;
  labelNote: string;
}

export const MAGNESIUM_COMPARISON: MagnesiumComparisonRow[] = [
  {
    form: "Magnesium Glycinate (Bisglycinate)",
    elementalPct: "~14%",
    absorption: "High, steady",
    giTolerance: "Very gentle",
    typicalUse: "Evening routine, sleep comfort, daily repletion",
    costPerDose: "$$",
    labelNote: "Watch for 'buffered' (means oxide added)",
  },
  {
    form: "Magnesium Citrate",
    elementalPct: "~11–16%",
    absorption: "High",
    giTolerance: "Mild laxative at higher doses",
    typicalUse: "Budget daily magnesium, occasional bowel regularity",
    costPerDose: "$",
    labelNote: "Available as powders & capsules",
  },
  {
    form: "Magnesium L-Threonate",
    elementalPct: "~7–8%",
    absorption: "Good (CNS-focused)",
    giTolerance: "Gentle",
    typicalUse: "Targeted cognitive focus; low elemental yield",
    costPerDose: "$$$",
    labelNote: "2,000 mg compound = ~144 mg elemental",
  },
  {
    form: "Magnesium Malate",
    elementalPct: "~15%",
    absorption: "High",
    giTolerance: "Gentle",
    typicalUse: "Daytime mineral intake, muscle comfort",
    costPerDose: "$$",
    labelNote: "Fewer capsule-heavy options than glycinate",
  },
  {
    form: "Magnesium Oxide",
    elementalPct: "~60%",
    absorption: "Low (~4% fractional)",
    giTolerance: "Draws water into bowel",
    typicalUse: "Osmotic laxative or cheap tablet filler",
    costPerDose: "$",
    labelNote: "Often hidden in 'Magnesium Complex' blends",
  },
];

export interface DecisionOutcome {
  id: string;
  title: string;
  subtitle: string;
  explanation: string;
  formToLookFor: string;
  doseNote: string;
  guideSlug: string;
  searchQuery: string;
}

export const DECISION_OUTCOMES: Record<string, DecisionOutcome> = {
  "sleep-gentle": {
    id: "sleep-gentle",
    title: "Unbuffered Magnesium Glycinate",
    subtitle: "Gentle evening support without digestive urgency",
    explanation:
      "Because your priority is evening calm and a sensitive stomach, a pure bisglycinate chelate avoids the osmotic water-drawing effect of citrate or oxide.",
    formToLookFor: "Magnesium (as magnesium bisglycinate), unbuffered",
    doseNote: "Start around 100–200 mg elemental magnesium 1–2 hours before bed. Check with a clinician first if you have kidney disease or take medication.",
    guideSlug: "glycinate-vs-citrate-vs-threonate",
    searchQuery: "magnesium glycinate unbuffered third party tested",
  },
  "sleep-budget": {
    id: "sleep-budget",
    title: "Magnesium Citrate (or Glycinate)",
    subtitle: "Well-absorbed, cost-effective daily repletion",
    explanation:
      "If your digestion handles citrate well, magnesium citrate offers strong solubility at a lower cost per 100 mg of elemental magnesium.",
    formToLookFor: "Magnesium (as magnesium citrate)",
    doseNote: "150–250 mg elemental magnesium with dinner or in the evening.",
    guideSlug: "magnesium-forms",
    searchQuery: "magnesium citrate third party tested",
  },
  "energy-d3": {
    id: "energy-d3",
    title: "Vitamin D3 in Oil (with optional K2)",
    subtitle: "Measured daily foundation—pair with a 25(OH)D blood test",
    explanation:
      "Rather than guessing with a megadose, a 25–50 mcg (1,000–2,000 IU) D3 softgel in olive or MCT oil covers baseline maintenance cleanly.",
    formToLookFor: "Cholecalciferol (D3) in olive or MCT oil",
    doseNote: "25–50 mcg (1,000–2,000 IU) daily with a meal; confirm via lab work.",
    guideSlug: "vitamin-d3",
    searchQuery: "vitamin D3 2000 IU softgels USP verified olive oil",
  },
  "cardio-omega": {
    id: "cardio-omega",
    title: "Triglyceride (rTG) Omega-3 (EPA + DHA)",
    subtitle: "Read the EPA + DHA sum, not total fish oil",
    explanation:
      "Look for a concentrated triglyceride-form fish oil or algal oil with IFOS/USP verification so you get meaningful EPA + DHA in 1–2 softgels.",
    formToLookFor: "rTG Fish Oil or Algal Oil with >= 600 mg EPA + DHA",
    doseNote: "Take with your largest meal to support absorption and minimize reflux.",
    guideSlug: "omega-3-labels",
    searchQuery: "omega 3 fish oil triglyceride IFOS certified EPA DHA",
  },
  "women40-multi": {
    id: "women40-multi",
    title: "Balanced Women's 40+ Multivitamin",
    subtitle: "Check iron status first, skip 5,000% megadoses",
    explanation:
      "Choose an iron-containing or iron-free formula based on your cycle and ferritin labs, with sensible ~100% DV coverage and independent testing.",
    formToLookFor: "USP/NSF tested multi with clear iron & B12 forms",
    doseNote: "Take with breakfast; keep magnesium and omega-3s in separate bottles if needed.",
    guideSlug: "multivitamins-women-over-40",
    searchQuery: "womens multivitamin 40 plus third party tested USP NSF",
  },
};
