import type { Faq } from "@/lib/seo";
import type { Guide } from "@/lib/editorial/guides";

/**
 * Answer-first FAQs for guides whose body has no question-style headings.
 * Each answer leads with the direct answer in its first sentence and stays
 * self-contained, so search snippets and AI assistants can quote it as is.
 * Facts mirror the guide body; rendered on the page and in FAQPage JSON-LD.
 */
const WRITTEN_FAQS: Record<string, Faq[]> = {
  "magnesium-forms": [
    {
      question: "Which form of magnesium is best absorbed?",
      answer:
        "Magnesium glycinate (bisglycinate), citrate and malate dissolve and absorb more reliably than magnesium oxide. Glycinate is the gentlest on digestion, citrate is well absorbed but mildly laxative at higher doses, and oxide is mostly used as a laxative or antacid because little of it is absorbed.",
    },
    {
      question: "What does elemental magnesium mean on a supplement label?",
      answer:
        "Elemental magnesium is the weight of the magnesium itself, without the molecule it is bound to. Magnesium glycinate is only about 14% elemental magnesium by weight, so compare products by the elemental milligrams in the Supplement Facts panel, not the compound weight on the front label.",
    },
    {
      question: "How much magnesium do adults need per day?",
      answer:
        "The NIH recommends about 400 to 420 mg of magnesium per day for adult men and 310 to 320 mg for adult women, from food and supplements combined. The upper limit for magnesium from supplements is 350 mg per day for adults unless a clinician advises otherwise.",
    },
    {
      question: "How can you tell if a magnesium supplement is mostly oxide?",
      answer:
        "Read the parentheses next to Magnesium in the Supplement Facts panel. The first form listed usually makes up most of the dose, so a label reading (as magnesium oxide, magnesium glycinate) is mainly oxide. Vague 'magnesium complex' or blend wording often hides oxide too.",
    },
  ],
  "glycinate-vs-citrate-vs-threonate": [
    {
      question: "Is magnesium glycinate or citrate better?",
      answer:
        "Magnesium glycinate is the better default when digestive comfort matters most, while magnesium citrate is well absorbed, cheaper and has a mild laxative effect at higher doses. Both raise magnesium status, so choose by gut tolerance and budget.",
    },
    {
      question: "Is magnesium L-threonate worth it?",
      answer:
        "Magnesium L-threonate is mainly studied for cognitive uses and is only about 7 to 8% elemental magnesium, the least of the common forms. It delivers the least magnesium per dollar, so it rarely works as a foundational supplement for correcting low intake.",
    },
    {
      question: "How do you compare the cost of magnesium supplements fairly?",
      answer:
        "Compare cost per 100 mg of elemental magnesium, not cost per bottle. Multiply the elemental milligrams per serving by the servings per container, divide the price by that total, and multiply by 100. Cheap bottles of low-elemental forms often cost more per useful dose.",
    },
  ],
  "vitamin-d3": [
    {
      question: "How many mcg is 1,000 IU of vitamin D?",
      answer:
        "1,000 IU of vitamin D equals 25 mcg. The conversion is 1 mcg = 40 IU, so 2,000 IU is 50 mcg and 5,000 IU is 125 mcg. US labels now list vitamin D in mcg first, often with the IU amount in parentheses.",
    },
    {
      question: "Is vitamin D3 better than vitamin D2?",
      answer:
        "Yes for most people: cholecalciferol (vitamin D3) raises and sustains blood 25(OH)D levels more reliably than ergocalciferol (vitamin D2). Check the parentheses on the Supplement Facts panel to confirm which form a product uses.",
    },
    {
      question: "Should vitamin D be taken with food?",
      answer:
        "Yes. Vitamin D is fat-soluble, so take it with a meal that contains some fat, or choose a softgel that dissolves it in an oil carrier. Taking it with the day's largest meal is a simple way to remember.",
    },
    {
      question: "How much vitamin D should adults take per day?",
      answer:
        "The NIH RDA for vitamin D is 15 mcg (600 IU) per day for adults aged 19 to 70 and 20 mcg (800 IU) over 70, with an upper limit of 100 mcg (4,000 IU). For higher or long-term doses, a 25(OH)D blood test tells you more than the label.",
    },
  ],
  "vitamin-d3-with-k2": [
    {
      question: "Why take vitamin K2 with vitamin D3?",
      answer:
        "Vitamin D3 helps the gut absorb calcium, and vitamin K2 activates proteins that direct that calcium toward bone rather than soft tissue. A combined product makes most sense when your diet is low in K2 or your D3 dose is higher than usual.",
    },
    {
      question: "What is the difference between MK-7 and MK-4?",
      answer:
        "MK-7 stays active in the bloodstream much longer than MK-4, so it is usually taken once a day at 90 to 120 mcg. MK-4 clears quickly and needs larger, more frequent doses. Labels should name the form, ideally all-trans MK-7.",
    },
    {
      question: "Can you take vitamin K2 if you are on warfarin?",
      answer:
        "Do not add vitamin K2 if you take warfarin or another vitamin K antagonist without your prescribing clinician's approval. Vitamin K directly changes how these blood thinners work, so even a small daily dose can affect your INR.",
    },
  ],
  "omega-3-labels": [
    {
      question: "How do you work out the real omega-3 dose on a fish oil label?",
      answer:
        "Add the EPA and DHA lines in the Supplement Facts panel for one serving, and ignore the large 'Total Fish Oil' number. Check the serving size first: two softgels with 500 mg EPA + DHA each is a different dose than one softgel with the same numbers.",
    },
    {
      question: "Is triglyceride (rTG) fish oil better than ethyl ester (EE)?",
      answer:
        "Both forms work. Re-esterified triglyceride (rTG) oil is often absorbed a little better, especially when taken without food, while ethyl ester (EE) oil is usually cheaper and absorbs well with a meal that contains fat.",
    },
    {
      question: "How can you tell if fish oil is fresh?",
      answer:
        "Look for a dark bottle, a batch or expiry date, and published third-party results from IFOS, USP, NSF or a GOED-compliant lab covering oxidation and heavy metals. A strong rancid or fishy smell when you open a softgel is a sign the oil has oxidized.",
    },
  ],
  "multivitamins-women-over-40": [
    {
      question: "Should women over 40 take a multivitamin with iron?",
      answer:
        "It depends on menstrual status and ferritin. Women who still have heavy periods may need the iron in a multivitamin, while many postmenopausal women do better with an iron-free formula unless bloodwork shows a deficiency.",
    },
    {
      question: "Does a multivitamin cover magnesium and calcium?",
      answer:
        "No. A one-a-day multivitamin cannot physically hold meaningful doses of magnesium or calcium, because each would need several hundred milligrams. If you need either mineral, plan to cover it with food or a separate supplement.",
    },
    {
      question: "What should women over 40 look for on a multivitamin label?",
      answer:
        "Look for well-absorbed or methylated vitamin B12, folate rather than megadose folic acid, vitamin D3, and modest percentages of the daily value rather than extreme ones. Prefer independently tested brands over proprietary herbal blends that hide individual doses.",
    },
  ],
  "how-to-read-supplement-facts": [
    {
      question: "How do you read a Supplement Facts label?",
      answer:
        "Read it in five steps: check the serving size and servings per container, read the chemical form in parentheses next to each nutrient, compare the amount per serving and % Daily Value, question any proprietary blend, and scan Other Ingredients for fillers, dyes and allergens.",
    },
    {
      question: "What is a proprietary blend on a supplement label?",
      answer:
        "A proprietary blend lists several ingredients under one total milligram weight without stating how much of each is included. Ingredients appear in descending order by weight, but the blend can hide small, ineffective doses of the ingredients named on the front label.",
    },
    {
      question: "What is the difference between Supplement Facts and Nutrition Facts?",
      answer:
        "Supplement Facts panels appear on dietary supplements and can list ingredients without an established Daily Value, the plant part used, and proprietary blends. Nutrition Facts panels appear on conventional foods and focus on calories, macronutrients and a set list of vitamins and minerals.",
    },
  ],
  "third-party-testing": [
    {
      question: "Does the FDA approve supplements before they are sold?",
      answer:
        "No. Under the Dietary Supplement Health and Education Act of 1994 (DSHEA), supplements generally do not need FDA approval for efficacy or purity before they are sold. Manufacturers are responsible for safety and labeling, which is why independent testing matters.",
    },
    {
      question: "Is 'GMP Certified' the same as third-party tested?",
      answer:
        "No. 'GMP Certified' means the factory follows baseline manufacturing rules, which is a minimum requirement. Third-party seals such as USP Verified, NSF Certified and Informed Choice test the finished product for label accuracy and contaminants.",
    },
    {
      question: "How do you verify a supplement's testing seal?",
      answer:
        "Check that the seal names a real program, then search for the exact product in that certifier's public directory, such as the USP Verified, NSF Certified for Sport or Informed Choice listings. A seal you cannot find in the directory should not be trusted.",
    },
  ],
};

/** Splits "Question? Answer." FAQ bullets written inside a guide section. */
function faqFromBullet(bullet: string): Faq | null {
  const at = bullet.indexOf("? ");
  if (at < 8) return null;
  return { question: bullet.slice(0, at + 1).trim(), answer: bullet.slice(at + 2).trim() };
}

/** FAQs written for guides with no question content of their own; rendered as a visible section. */
export function getWrittenFaqs(slug: string): Faq[] {
  return WRITTEN_FAQS[slug] ?? [];
}

/**
 * Every question the guide answers on the page: written FAQs, question-style
 * section headings (answered by the section's first paragraph), and
 * "Question? Answer." bullets in its FAQ section. Used for FAQPage JSON-LD.
 */
export function collectGuideFaqs(guide: Guide): Faq[] {
  const faqs: Faq[] = [...getWrittenFaqs(guide.slug)];
  for (const section of guide.sections) {
    if (section.heading.trim().endsWith("?") && section.paragraphs[0]) {
      faqs.push({ question: section.heading.trim(), answer: section.paragraphs[0] });
    }
    if (/frequently asked questions/i.test(section.heading) && section.bullets) {
      for (const b of section.bullets) {
        const faq = faqFromBullet(b);
        if (faq) faqs.push(faq);
      }
    }
  }
  const seen = new Set<string>();
  return faqs.filter((f) => {
    const key = f.question.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
