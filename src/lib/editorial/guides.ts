export type CategoryId =
  | "minerals"
  | "fat-soluble-vitamins"
  | "omega-fatty-acids"
  | "daily-foundations"
  | "label-literacy";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  shortTitle: string;
  category: CategoryId;
  categoryLabel: string;
  readTime: string;
  updatedAt: string;
  summary: string;
  featured: boolean;
  keyTakeaways: string[];
  sections: GuideSection[];
  labelChecklist: string[];
  amazonPattern: {
    title: string;
    description: string;
    searchQuery: string;
    buttonLabel: string;
  };
}

export const GUIDES: Guide[] = [
  {
    slug: "magnesium-forms",
    title: "Magnesium Forms Explained: Reading Beyond the Front Label",
    shortTitle: "Magnesium Forms",
    category: "minerals",
    categoryLabel: "Minerals",
    readTime: "6 min read",
    updatedAt: "December 2026",
    summary:
      "Why '400 mg Magnesium' on the front of a bottle rarely tells the whole story—and how bound forms determine absorption, tolerance, and elemental yield.",
    featured: true,
    keyTakeaways: [
      "Elemental magnesium is the actual mineral weight your body uses, not the total compound weight.",
      "Chelated forms (glycinate, malate) and organic salts (citrate) dissolve more reliably than magnesium oxide.",
      "Check the 'Other Ingredients' and parentheses in the Supplement Facts panel to spot oxide blends.",
    ],
    sections: [
      {
        heading: "Why magnesium always comes bound to another molecule",
        paragraphs: [
          "Pure elemental magnesium is reactive and unstable on its own. In supplements, it is bound to an amino acid (such as glycine), an organic acid (such as citric or malic acid), or an inorganic salt (such as oxide).",
          "That partner molecule changes three practical things: how well the mineral dissolves in digestive fluid, how much water it draws into the bowel, and how many capsules are needed to reach a meaningful elemental dose.",
        ],
        callout: {
          title: "Label trap: Compound weight vs. elemental weight",
          body: "A label reading 'Magnesium Glycinate 2,000 mg' often yields roughly 200 mg to 280 mg of actual elemental magnesium. Always read the amount listed next to 'Magnesium (from...)' in the Supplement Facts table.",
        },
      },
      {
        heading: "The five forms you will see on 95% of bottles",
        paragraphs: [
          "Most retail magnesium supplements fall into five predictable categories. Knowing their trade-offs prevents buying a bottle that causes digestive urgency or delivers less elemental mineral than expected.",
        ],
        bullets: [
          "Magnesium Glycinate (Bisglycinate): Bound to glycine. Gentle on digestion, commonly chosen for evening routines and steady daily repletion.",
          "Magnesium Citrate: Bound to citric acid. Well absorbed and widely available; draws water into the intestines at higher doses.",
          "Magnesium L-Threonate: Patented chelate studied for crossing the blood-brain barrier; carries a lower elemental percentage per capsule and higher cost.",
          "Magnesium Malate: Bound to malic acid. Often chosen for daytime use; moderate elemental density and generally well tolerated.",
          "Magnesium Oxide: High elemental percentage by weight (roughly 60%), but poor solubility in water; frequently used as a cheap filler in 'blends' or as an osmotic laxative.",
        ],
      },
      {
        heading: "How to spot a quiet magnesium oxide blend",
        paragraphs: [
          "Some products advertise 'Triple Magnesium Complex' or 'Magnesium Glycinate Blend' on the front, while listing 'Magnesium (as magnesium oxide, magnesium glycinate, magnesium citrate)' in the facts panel.",
          "Because FDA rules require ingredients to be listed in descending order by weight—or when grouped, often dominated by the cheapest high-density salt—seeing oxide first in the parentheses usually means most of the elemental dose is oxide.",
        ],
      },
    ],
    labelChecklist: [
      "Confirm the exact chemical form inside parentheses next to Magnesium.",
      "Verify whether the milligram number is elemental magnesium or total compound weight.",
      "Check serving size: 200 mg of true bisglycinate typically requires 2 capsules, not 1 tiny tablet.",
      "Look for 'buffered'—which is industry shorthand for adding magnesium oxide to shrink capsule count.",
    ],
    amazonPattern: {
      title: "Single-form chelated magnesium pattern",
      description:
        "Search for non-buffered magnesium glycinate with third-party testing and clear elemental dosing.",
      searchQuery: "magnesium glycinate unbuffered third party tested",
      buttonLabel: "Search this pattern on Amazon",
    },
  },
  {
    slug: "glycinate-vs-citrate-vs-threonate",
    title: "Magnesium Glycinate vs. Citrate vs. Threonate",
    shortTitle: "Glycinate vs. Citrate vs. Threonate",
    category: "minerals",
    categoryLabel: "Minerals",
    readTime: "5 min read",
    updatedAt: "December 2026",
    summary:
      "A side-by-side look at the three most searched magnesium forms: gut tolerance, elemental density, cost per 100 mg, and practical use cases.",
    featured: true,
    keyTakeaways: [
      "Glycinate is the default choice when digestive comfort is the priority.",
      "Citrate is well absorbed and budget-friendly, with a mild laxative tendency at higher doses.",
      "Threonate delivers less elemental magnesium per dollar, so it rarely replaces a foundational mineral if your goal is correcting low intake.",
    ],
    sections: [
      {
        heading: "Comparing the three side by side",
        paragraphs: [
          "All three forms supply elemental magnesium, but they behave differently in the gut and cost dramatically different amounts per 100 mg of elemental mineral.",
          "Rather than asking which form is 'best' in the abstract, match the form to your digestive tolerance, budget, and whether you are trying to reach a daily elemental target.",
        ],
        bullets: [
          "Glycinate: ~14% elemental magnesium by weight. Minimal GI upset. Typically 2–3 capsules for 200–300 mg elemental.",
          "Citrate: ~11–16% elemental magnesium depending on hydration state. Good solubility; can soften stools above 250–300 mg.",
          "L-Threonate: ~7–8% elemental magnesium. Standard 3-capsule serving provides ~144 mg elemental magnesium from ~2,000 mg of compound.",
        ],
      },
      {
        heading: "When each pattern makes sense",
        paragraphs: [
          "Choose glycinate if you want steady daily magnesium in the evening without loose stools. Choose citrate if you prefer powders or capsules at a lower cost and tolerate citrate well—or appreciate mild bowel regularity.",
          "Choose L-threonate only if you specifically want that studied cognitive-focused compound and understand you are paying a premium for a smaller elemental dose.",
        ],
        callout: {
          title: "Watch the % Daily Value",
          body: "The Adult % Daily Value for magnesium is 420 mg from all sources (food + supplements). Many clinicians remind readers that supplemental magnesium has a Tolerable Upper Intake Level (UL) of 350 mg/day from supplements alone unless guided by a clinician.",
        },
      },
    ],
    labelChecklist: [
      "Compare cost per 100 mg of elemental magnesium, not cost per bottle.",
      "For L-threonate, verify it lists ~144 mg elemental magnesium per ~2,000 mg Magtein.",
      "For glycinate, avoid 'buffered' formulas if you want zero magnesium oxide.",
    ],
    amazonPattern: {
      title: "Pure magnesium glycinate or citrate pattern",
      description:
        "Compare third-party tested glycinate and citrate options without proprietary blends.",
      searchQuery: "magnesium glycinate USP or NSF tested",
      buttonLabel: "Compare on Amazon",
    },
  },
  {
    slug: "vitamin-d3",
    title: "Vitamin D3: Dosing, IU vs. mcg, and Blood Testing",
    shortTitle: "Vitamin D3",
    category: "fat-soluble-vitamins",
    categoryLabel: "Fat-Soluble Vitamins",
    readTime: "5 min read",
    updatedAt: "December 2026",
    summary:
      "How to read modern mcg and IU conversions on Vitamin D3 labels, why carrier oils matter for absorption, and why a 25(OH)D lab test beats guessing.",
    featured: true,
    keyTakeaways: [
      "1,000 IU equals 25 mcg; 2,000 IU equals 50 mcg; 5,000 IU equals 125 mcg.",
      "Cholecalciferol (D3) raises and sustains blood 25(OH)D more reliably than ergocalciferol (D2).",
      "Vitamin D is fat-soluble—softgels with an oil carrier or taking tablets with a meal containing fat improves absorption.",
    ],
    sections: [
      {
        heading: "Why labels now lead with mcg instead of IU",
        paragraphs: [
          "Updated FDA Supplement Facts rules require Vitamin D to be declared in micrograms (mcg), with International Units (IU) optional in parentheses. Many shoppers mistake '50 mcg' for a tiny dose when it is actually 2,000 IU.",
          "Memorizing the simple multiplier—divide IU by 40 to get mcg, or multiply mcg by 40 to get IU—prevents accidental under- or over-dosing.",
        ],
        callout: {
          title: "Quick conversion reference",
          body: "25 mcg = 1,000 IU | 50 mcg = 2,000 IU | 100 mcg = 4,000 IU (the adult Tolerable Upper Intake Level without medical supervision) | 125 mcg = 5,000 IU.",
        },
      },
      {
        heading: "Form, carrier oil, and timing",
        paragraphs: [
          "Look for cholecalciferol (Vitamin D3) rather than D2. For vegan formulas, lichen-derived D3 is chemically identical to lanolin-derived D3.",
          "Because Vitamin D dissolves in fat, softgels suspended in olive, coconut (MCT), or avocado oil are convenient. Dry tablets work too, provided you take them alongside a meal that includes dietary fat.",
        ],
      },
      {
        heading: "Test before chasing high doses",
        paragraphs: [
          "Individual response to Vitamin D varies with baseline status, body composition, sun exposure, and genetics. Taking 5,000 IU or 10,000 IU indefinitely without checking a 25-hydroxyvitamin D [25(OH)D] blood test is guesswork.",
          "For many adults, 1,000–2,000 IU (25–50 mcg) daily maintains steady levels, while higher repletion doses are best guided by lab work.",
        ],
      },
    ],
    labelChecklist: [
      "Check both mcg and IU so you know the exact daily dose.",
      "Confirm the form is cholecalciferol (D3).",
      "Look for a clean carrier oil (olive oil or MCT) or plan to take tablets with food.",
      "Verify third-party testing—fat-soluble vitamins can degrade if poorly manufactured.",
    ],
    amazonPattern: {
      title: "Measured-dose Vitamin D3 softgel pattern",
      description:
        "Search for 1,000–2,000 IU (25–50 mcg) D3 softgels in olive or MCT oil with USP or NSF verification.",
      searchQuery: "vitamin D3 2000 IU softgels USP verified olive oil",
      buttonLabel: "Search this pattern on Amazon",
    },
  },
  {
    slug: "vitamin-d3-with-k2",
    title: "Vitamin D3 with K2: When Pairing Makes Sense",
    shortTitle: "D3 with K2",
    category: "fat-soluble-vitamins",
    categoryLabel: "Fat-Soluble Vitamins",
    readTime: "5 min read",
    updatedAt: "December 2026",
    summary:
      "Understanding how Vitamin D3 and Vitamin K2 (MK-7 vs. MK-4) interact around calcium metabolism, and when a combined bottle is worth it—or best avoided.",
    featured: false,
    keyTakeaways: [
      "Vitamin D helps absorb calcium; Vitamin K2 activates proteins (osteocalcin, MGP) that direct calcium into bone rather than soft tissue.",
      "MK-7 stays active in the bloodstream longer (allowing once-daily dosing around 90–120 mcg) than MK-4.",
      "If you take warfarin or other vitamin K-antagonist blood thinners, do not add K2 without your prescribing clinician's approval.",
    ],
    sections: [
      {
        heading: "The physiology in plain language",
        paragraphs: [
          "Vitamin D3 increases intestinal calcium absorption and stimulates production of calcium-binding proteins. Vitamin K2 is the cofactor that carboxylates—activates—those proteins so calcium is deposited in bone matrix rather than lingering in vessel walls.",
          "If you already eat fermented foods or plenty of leafy greens (K1) and dairy/eggs, your baseline K status may be adequate for modest D3 doses. Pairing becomes more relevant at higher D3 intakes or when dietary K2 is low.",
        ],
      },
      {
        heading: "MK-7 vs. MK-4 on the facts panel",
        paragraphs: [
          "Labels typically use one of two K2 forms: Menaquinone-7 (MK-7), often fermented from chickpeas or natto, and Menaquinone-4 (MK-4), usually synthetic.",
          "MK-7 has a much longer half-life in circulation, so 90–120 mcg once per day is standard. Check for 'trans' or 'all-trans MK-7' (such as MenaQ7), as the cis isomer is biologically inactive.",
        ],
        callout: {
          title: "Medication check: Anticoagulants",
          body: "Vitamin K directly opposes warfarin (Coumadin). Anyone on vitamin K-antagonist medication should keep vitamin K intake consistent and consult their clinician before starting D3+K2.",
        },
      },
    ],
    labelChecklist: [
      "Confirm the K2 form is specified (MK-7 or MK-4), not just 'Vitamin K'.",
      "For MK-7, look for 90–120 mcg and ideally 'all-trans' specification.",
      "Keep D3 in a sensible daily range (1,000–2,000 IU / 25–50 mcg) unless labs dictate otherwise.",
    ],
    amazonPattern: {
      title: "D3 + all-trans MK-7 combination pattern",
      description:
        "Search for D3 (2,000 IU) paired with 90–100 mcg all-trans MK-7 in an oil softgel.",
      searchQuery: "vitamin D3 2000 IU K2 MK-7 all-trans third party tested",
      buttonLabel: "Search this pattern on Amazon",
    },
  },
  {
    slug: "omega-3-labels",
    title: "How to Read Omega-3 & Fish Oil Labels",
    shortTitle: "Omega-3 Labels",
    category: "omega-fatty-acids",
    categoryLabel: "Omega Fatty Acids",
    readTime: "6 min read",
    updatedAt: "December 2026",
    summary:
      "Why '1,200 mg Fish Oil' on the front rarely equals 1,200 mg of omega-3s—and how to check EPA + DHA, chemical form, and freshness.",
    featured: true,
    keyTakeaways: [
      "Always add up the EPA + DHA lines in the Supplement Facts panel; ignore the larger 'Total Fish Oil' number.",
      "Triglyceride (rTG) forms absorb better on an empty stomach than ethyl ester (EE) forms, though EE absorbs well with a fatty meal.",
      "Look for IFOS 5-star, USP, or GOED-compliant testing for heavy metals and oxidation (TOTOX).",
    ],
    sections: [
      {
        heading: "The front-label math problem",
        paragraphs: [
          "Standard un-concentrated fish oil is only about 30% EPA and DHA by weight. A '1,000 mg Fish Oil' softgel frequently contains just 180 mg EPA and 120 mg DHA—300 mg of active omega-3s and 700 mg of other fatty acids.",
          "Concentrated formulas can pack 600 mg to 900+ mg of combined EPA + DHA into a single softgel, reducing the pill burden if you are aiming for 1,000 mg of combined EPA + DHA daily.",
        ],
        callout: {
          title: "Serving size trap",
          body: "Check whether the EPA and DHA numbers are per 1 softgel or per 2 softgels. Many bottles print '1,280 mg Omega-3s' prominently while requiring 2 large softgels per serving.",
        },
      },
      {
        heading: "Triglyceride (rTG) vs. Ethyl Ester (EE) vs. Algal Oil",
        paragraphs: [
          "To concentrate fish oil, manufacturers convert natural triglycerides into ethyl esters (EE). Higher-tier brands convert them back into re-esterified triglycerides (rTG), which mirror natural fish fat and absorb more readily.",
          "If you eat plant-based or avoid fish, algal oil provides direct DHA (and often EPA) from microalgae—avoiding ocean contaminant accumulation altogether.",
        ],
      },
      {
        heading: "Freshness and oxidation",
        paragraphs: [
          "Omega-3 fats are polyunsaturated and oxidize easily when exposed to heat, light, or oxygen. Rancid oil smells strongly fishy and may lose potency.",
          "Look for dark or opaque bottles, added antioxidants like mixed tocopherols or rosemary extract, and third-party oxidation testing (such as IFOS batch reports).",
        ],
      },
    ],
    labelChecklist: [
      "Add EPA mg + DHA mg per serving—this is your real active dose.",
      "Check serving size (1 vs. 2 softgels).",
      "Look for triglyceride (rTG) form or plan to take EE forms with a meal.",
      "Verify IFOS, USP, or NSF certification for purity and low oxidation.",
    ],
    amazonPattern: {
      title: "High-EPA/DHA triglyceride fish oil pattern",
      description:
        "Search for concentrated rTG fish oil with IFOS certification and clear EPA/DHA breakdown.",
      searchQuery: "omega 3 fish oil triglyceride IFOS certified EPA DHA",
      buttonLabel: "Search this pattern on Amazon",
    },
  },
  {
    slug: "multivitamins-women-over-40",
    title: "Multivitamins for Women Over 40: What Actually Changes",
    shortTitle: "Women Over 40 Multis",
    category: "daily-foundations",
    categoryLabel: "Daily Foundations",
    readTime: "6 min read",
    updatedAt: "December 2026",
    summary:
      "Why 'Women's 40+' marketing often overstates minor herbal blends while missing the real label shifts: iron status, B12 absorption, choline, and reasonable doses.",
    featured: false,
    keyTakeaways: [
      "Iron needs depend on menstruation: pre- or perimenopausal women with heavy cycles may still need iron, while postmenopausal women usually want iron-free formulas.",
      "No one-a-day multivitamin can fit meaningful doses of magnesium or calcium—expect to treat those separately if needed.",
      "Look for methylated or bioavailable B12, folate (not megadose folic acid), and modest percentages (50–150% DV) rather than 5,000% megadoses.",
    ],
    sections: [
      {
        heading: "Iron: the single biggest fork in the road",
        paragraphs: [
          "Many '50+' multivitamins automatically remove iron, while general 'Women's' formulas include 18 mg (100% DV). For women in their 40s, the transition through perimenopause means iron needs vary widely.",
          "If you still menstruate—especially heavily—and lab work (ferritin) shows low iron stores, an iron-containing multi or targeted iron may help. If you no longer menstruate or have normal/high ferritin, an iron-free formula avoids unnecessary accumulation.",
        ],
      },
      {
        heading: "What a multivitamin cannot physically hold",
        paragraphs: [
          "Calcium and magnesium are bulky minerals. A single capsule cannot hold 400 mg of magnesium or 1,000 mg of calcium alongside 20 other nutrients—there simply isn't physical space.",
          "When a one-a-day multi claims 'with Magnesium and Calcium,' check the % DV: it is often 5% to 12% of the daily target, and frequently in oxide or carbonate form.",
        ],
        callout: {
          title: "Watch out for megadoses and proprietary 'beauty blends'",
          body: "Huge doses of biotin (e.g. 5,000–10,000 mcg) can interfere with certain lab tests (including thyroid and troponin assays). Calm, balanced doses near 100% DV are usually safer and more thoughtful.",
        },
      },
      {
        heading: "Nutrients worth checking on the panel",
        paragraphs: [
          "Look for Vitamin B12 (methylcobalamin or cyanocobalamin—absorption of food-bound B12 can dip in midlife), Vitamin D3 (at least 1,000 IU / 25 mcg), iodine (important if you use non-iodized sea salt), and selenium.",
          "Choline is frequently omitted or under-dosed in multis; seeing at least some choline bitartrate or phosphatidylcholine is a sign of a careful formulation.",
        ],
      },
    ],
    labelChecklist: [
      "Decide iron vs. iron-free based on cycle status and ferritin labs.",
      "Avoid 1,000%+ megadoses of B-vitamins or high-dose biotin before lab draws.",
      "Accept that magnesium and omega-3s belong in separate bottles, not squeezed into a multi.",
      "Prefer USP, NSF, or ConsumerLab-reviewed brands over proprietary herbal blends.",
    ],
    amazonPattern: {
      title: "Balanced women's 40+ multivitamin pattern",
      description:
        "Search for third-party tested women's multivitamins with moderate % DV and clear iron labeling.",
      searchQuery: "womens multivitamin 40 plus third party tested USP NSF",
      buttonLabel: "Search this pattern on Amazon",
    },
  },
  {
    slug: "how-to-read-supplement-facts",
    title: "How to Read a Supplement Facts Panel Step by Step",
    shortTitle: "Reading a Facts Panel",
    category: "label-literacy",
    categoryLabel: "Label Literacy",
    readTime: "5 min read",
    updatedAt: "December 2026",
    summary:
      "A five-part inspection routine you can run in 30 seconds on any supplement bottle—from serving size math to proprietary blend red flags.",
    featured: true,
    keyTakeaways: [
      "Start with Serving Size and Servings Per Container—front-label numbers often assume 2 or 3 capsules.",
      "Read the parenthetical chemical form right next to every vitamin or mineral name.",
      "Be skeptical of 'Proprietary Blends' that hide individual ingredient doses behind one total milligram number.",
    ],
    sections: [
      {
        heading: "1. Serving Size & Servings Per Container",
        paragraphs: [
          "Before looking at any nutrient amount, look at the top-left of the Supplement Facts box. If the serving size is '2 Capsules' and the bottle has 60 capsules, you are holding a 30-day supply—not a 60-day supply.",
          "Every milligram and % Daily Value below that line applies to the full serving, not a single pill.",
        ],
      },
      {
        heading: "2. Nutrient Name + Parenthetical Form",
        paragraphs: [
          "Legally, manufacturers can list 'Magnesium' or 'Vitamin B12', and then place the exact chemical source in parentheses: '(as magnesium bisglycinate)' or '(as methylcobalamin)'.",
          "If parentheses are missing or list multiple forms separated by commas, you cannot tell how much of the better-absorbed form is actually inside.",
        ],
      },
      {
        heading: "3. Amount Per Serving & % Daily Value",
        paragraphs: [
          "Compare the amount per serving against realistic reference intakes. Very high % DV numbers (like 4,000% B12 or 10,000% biotin) are rarely necessary for maintenance and mostly serve marketing.",
          "An asterisk or dagger (†) in the % DV column means 'Daily Value not established'—normal for omega-3s, CoQ10, or herbal extracts, but a prompt to check studied doses.",
        ],
      },
      {
        heading: "4. Proprietary Blends & Other Ingredients",
        paragraphs: [
          "A proprietary blend groups multiple ingredients under one total weight. Under FDA rules, ingredients must be listed in descending order of weight, meaning the first item could make up 90% of the blend while the headline herb is only a dusting.",
          "Finally, scan 'Other Ingredients' below the thick bottom bar for allergens, unnecessary artificial dyes, or titanium dioxide.",
        ],
      },
    ],
    labelChecklist: [
      "Divide price by number of servings, not number of capsules.",
      "Check parenthetical chemical forms for every mineral and fat-soluble vitamin.",
      "Walk away from proprietary blends when exact dosing matters.",
      "Scan Other Ingredients for fillers, dyes, or allergens.",
    ],
    amazonPattern: {
      title: "Transparent-label supplement pattern",
      description:
        "Look for single-ingredient or fully disclosed formulas with zero proprietary blends.",
      searchQuery: "USP verified single ingredient supplement",
      buttonLabel: "Explore verified patterns on Amazon",
    },
  },
  {
    slug: "third-party-testing",
    title: "What Third-Party Testing Actually Means (USP, NSF, ConsumerLab)",
    shortTitle: "Third-Party Testing",
    category: "label-literacy",
    categoryLabel: "Label Literacy",
    readTime: "6 min read",
    updatedAt: "December 2026",
    summary:
      "Why 'GMP Certified' or 'Lab Tested' on a label isn't the same as independent verification—and what USP, NSF, and Informed Choice actually check.",
    featured: false,
    keyTakeaways: [
      "Under DSHEA, supplements do not require pre-market FDA approval for efficacy or purity before hitting shelves.",
      "'GMP Certified' only means the factory follows baseline FDA manufacturing rules—it is a legal minimum, not a quality badge.",
      "Independent seals like USP Verified, NSF Certified, and Informed Choice test finished bottles for label accuracy, disintegration, and contaminants.",
    ],
    sections: [
      {
        heading: "What 'third-party tested' does—and does not—guarantee",
        paragraphs: [
          "Independent testing verifies three concrete things: identity and potency (what's on the label is actually in the bottle), purity (heavy metals, microbes, and undeclared drugs are below strict limits), and often disintegration (the tablet actually breaks apart in stomach fluid).",
          "It does not prove that a supplement will cure a condition or that you personally need it. It simply ensures you are getting an honest, uncontaminated bottle.",
        ],
      },
      {
        heading: "The seals worth knowing",
        paragraphs: [
          "Not all badges carry the same weight. Some are genuine independent auditing programs; others are vague marketing icons invented by the brand itself.",
        ],
        bullets: [
          "USP Verified: Tests finished products, audits manufacturing facilities, and conducts ongoing off-the-shelf testing. One of the strictest public standards.",
          "NSF Certified / NSF Certified for Sport: Verifies label claims and screens for contaminants; the Sport tier also screens for 280+ banned athletic substances.",
          "Informed Choice / Informed Sport: Batch-level or monthly retail testing focused on contaminant and banned-substance screening.",
          "IFOS (International Fish Oil Standards): Batch-specific testing for omega-3 potency, heavy metals, PCBs, and oxidation.",
          "ConsumerLab.com: Independent subscriber-funded testing that publishes comparative pass/fail reports across retail brands.",
        ],
        callout: {
          title: "Red flag: 'In-house lab tested' or 'FDA Registered Facility'",
          body: "Every supplement facility in the US is required to register with the FDA and follow cGMPs. Printing 'FDA Registered' or 'Lab Tested' without naming an independent certifier or offering a batch Certificate of Analysis (COA) is marketing noise.",
        },
      },
    ],
    labelChecklist: [
      "Look for a named independent seal (USP, NSF, Informed Choice, IFOS) rather than generic 'Lab Tested' icons.",
      "Verify the seal on the certifier's public directory if you are unsure.",
      "Treat 'GMP Certified' as a baseline requirement, not a differentiator.",
    ],
    amazonPattern: {
      title: "USP & NSF verified supplement pattern",
      description:
        "Filter directly for independently audited supplements with public verification seals.",
      searchQuery: "USP verified supplements",
      buttonLabel: "Search USP Verified on Amazon",
    },
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getFeaturedGuides(): Guide[] {
  return GUIDES.filter((g) => g.featured);
}

export function getGuidesByCategory(category: CategoryId): Guide[] {
  return GUIDES.filter((g) => g.category === category);
}
