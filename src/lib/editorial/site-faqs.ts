import type { Faq } from "@/lib/seo";

export interface LinkedFaq extends Faq {
  /** Guide that answers the question in depth (internal link under the answer). */
  guide?: { slug: string; label: string };
}

/**
 * Homepage quick answers: the questions the site exists to answer. Each answer
 * opens with the direct answer and stays self-contained for snippets and AI
 * citations; the linked guide carries the detail.
 */
export const HOME_FAQS: LinkedFaq[] = [
  {
    question: "How do you read a supplement label?",
    answer:
      "Read the Supplement Facts panel in five steps: check the serving size, read the chemical form in parentheses next to each nutrient, compare the amount per serving and % Daily Value, question any proprietary blend, and scan Other Ingredients for fillers and allergens. The front label is marketing; the panel is the product.",
    guide: { slug: "how-to-read-supplement-facts", label: "How to read a Supplement Facts panel" },
  },
  {
    question: "What does elemental dose mean on a supplement?",
    answer:
      "The elemental dose is the weight of the mineral itself, without the molecule it is bound to. Magnesium glycinate is about 14% elemental magnesium, so a 1,000 mg capsule supplies roughly 140 mg of magnesium. Compare products by the elemental number, not the compound weight on the front.",
    guide: { slug: "magnesium-forms", label: "Magnesium forms explained" },
  },
  {
    question: "Which form of magnesium is best?",
    answer:
      "Magnesium glycinate is the best default for most people because it is well absorbed and gentle on digestion. Citrate is well absorbed and cheaper but mildly laxative at higher doses, L-threonate is studied for cognition but low in elemental magnesium, and oxide is mostly used as a laxative.",
    guide: { slug: "glycinate-vs-citrate-vs-threonate", label: "Glycinate vs. citrate vs. threonate" },
  },
  {
    question: "How many mcg is 1,000 IU of vitamin D3?",
    answer:
      "1,000 IU of vitamin D3 is 25 mcg, because 1 mcg equals 40 IU. That makes 2,000 IU equal to 50 mcg and 5,000 IU equal to 125 mcg. The NIH upper limit for adults is 100 mcg (4,000 IU) per day unless a clinician advises more.",
    guide: { slug: "vitamin-d3", label: "Reading a vitamin D3 label" },
  },
  {
    question: "How much omega-3 is in a 1,000 mg fish oil capsule?",
    answer:
      "Usually far less than 1,000 mg. Standard fish oil is often about 30% EPA + DHA, so a 1,000 mg softgel commonly supplies around 300 mg of omega-3s, while concentrated triglyceride (rTG) oils reach 60 to 85%. Add the EPA and DHA lines on the label to find your real dose.",
    guide: { slug: "omega-3-labels", label: "How to read an omega-3 label" },
  },
  {
    question: "What is the difference between USP Verified and GMP Certified?",
    answer:
      "GMP (Good Manufacturing Practice) is the baseline FDA manufacturing requirement for all supplement facilities. USP Verified, NSF Certified, and Informed Choice go further by independently testing finished bottles to confirm potency, purity, and absence of contaminants.",
    guide: { slug: "third-party-testing", label: "Third-party testing seals explained" },
  },
  {
    question: "Does VitaminsandSupplement.com accept paid rankings?",
    answer:
      "No. The site accepts no sponsored posts, paid brand placements or free-product review exchanges. Some product links are Amazon affiliate links that earn a commission at no extra cost to you, and picks are based on label transparency and independent testing.",
  },
];
