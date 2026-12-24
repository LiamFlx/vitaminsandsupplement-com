import type { Guide } from "@/lib/editorial/guides";

/**
 * Contextual internal links inside guide body copy. The first mention of a
 * key term links to the guide that covers it in depth, with the term itself as
 * descriptive anchor text. Rules are ordered most specific first.
 */
const LINK_RULES: Array<{ pattern: RegExp; slug: string }> = [
  { pattern: /\bthird-party (?:testing|tested|seals?|certification)\b/i, slug: "third-party-testing" },
  { pattern: /\bSupplement Facts (?:panel|label)s?\b/i, slug: "how-to-read-supplement-facts" },
  { pattern: /\bproprietary blends?\b/i, slug: "how-to-read-supplement-facts" },
  { pattern: /\bNutrition Facts (?:label|panel)s?\b/i, slug: "how-to-understand-the-nutrition-facts-label" },
  { pattern: /\belemental magnesium\b/i, slug: "magnesium-forms" },
  { pattern: /\bmagnesium (?:bis)?glycinate\b/i, slug: "glycinate-vs-citrate-vs-threonate" },
  { pattern: /\bmagnesium oxide\b/i, slug: "types-of-magnesium-benefits-absorption-best-forms" },
  { pattern: /\b(?:vitamin )?K2\b/, slug: "vitamin-d3-with-k2" },
  { pattern: /\bvitamin D3?\b/i, slug: "vitamin-d3" },
  { pattern: /\b(?:EPA and DHA|EPA \+ DHA|fish oil)\b/i, slug: "omega-3-labels" },
  { pattern: /(?:%\s?Daily Value|%DV)\b/, slug: "what-percent-dv-is-high" },
  { pattern: /\bdagger\b/i, slug: "why-is-there-a-cross-on-supplement-facts" },
  { pattern: /\bmultivitamins?\b/i, slug: "how-to-choose-a-multivitamin-2026" },
  { pattern: /\bcreatine\b/i, slug: "creatine-monohydrate-guide-2026" },
  { pattern: /\bessential vitamins\b/i, slug: "what-are-all-13-essential-vitamins" },
  { pattern: /\bessential minerals\b/i, slug: "top-essential-minerals-human-health-magnesium-calcium-iron" },
  // Broad terms. The earliest mention in a paragraph wins; at the same position,
  // rule order breaks the tie, so a specific phrase beats its broad prefix.
  { pattern: /\bomega-3s?\b/i, slug: "omega-3-labels" },
  { pattern: /\bcalcium\b/i, slug: "top-essential-minerals-human-health-magnesium-calcium-iron" },
  { pattern: /\b(?:vitamin )?B12\b/, slug: "what-are-all-13-essential-vitamins" },
  { pattern: /\bmagnesium\b/i, slug: "magnesium-forms" },
];

const MAX_LINKS_PER_GUIDE = 5;

export interface InlineLink {
  start: number;
  end: number;
  slug: string;
}

/**
 * Picks at most one link per paragraph and five per guide, each target once,
 * never the guide itself. Keyed by `${sectionIndex}-${paragraphIndex}`.
 */
export function planGuideLinks(guide: Guide, knownSlugs: Set<string>): Map<string, InlineLink> {
  const plan = new Map<string, InlineLink>();
  const used = new Set<string>([guide.slug]);
  guide.sections.forEach((section, si) => {
    section.paragraphs.forEach((text, pi) => {
      if (plan.size >= MAX_LINKS_PER_GUIDE) return;
      let best: InlineLink | null = null;
      for (const rule of LINK_RULES) {
        if (used.has(rule.slug) || !knownSlugs.has(rule.slug)) continue;
        const match = rule.pattern.exec(text);
        if (match && (!best || match.index < best.start)) {
          best = { start: match.index, end: match.index + match[0].length, slug: rule.slug };
        }
      }
      if (best) {
        plan.set(`${si}-${pi}`, best);
        used.add(best.slug);
      }
    });
  });
  return plan;
}
