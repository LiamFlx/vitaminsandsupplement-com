export type CategoryId =
  | "minerals"
  | "fat-soluble-vitamins"
  | "omega-fatty-acids"
  | "daily-foundations"
  | "label-literacy";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Optional comparison table rendered after the paragraphs. */
  table?: { headers: string[]; rows: string[][] };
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
      {
        heading: "Quick answers: sleep, digestion, and daily limits",
        paragraphs: [
          "For sleep and stress, magnesium glycinate (also labeled bisglycinate) is the form most often chosen. It is gentle on the stomach, which makes it practical for evening use.",
          "For occasional constipation, magnesium citrate is the more common choice. Magnesium oxide is cheaper and has a high elemental share, but it is poorly absorbed for raising blood magnesium, so it is mainly used as a laxative or antacid.",
          "Check the Supplement Facts panel for the elemental amount in milligrams. The compound weight on the front label can be several times larger than the elemental dose.",
          "Healthy adults can generally take magnesium daily while supplemental intake stays at or below 350 mg of elemental magnesium, the adult upper limit for supplements, unless a clinician advises otherwise. Talk to a clinician first if you have kidney disease or take antibiotics or thyroid medication.",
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
  {
    slug: "types-of-magnesium-benefits-absorption-best-forms",
    title: "Types of Magnesium: Benefits, Absorption, and Which Form Fits Your Goals",
    shortTitle: "Types of Magnesium",
    category: "minerals",
    categoryLabel: "Minerals",
    readTime: "12 min read",
    updatedAt: "December 2026",
    summary: "Not all magnesium supplements are the same. Learn which forms work best for sleep, brain health, constipation, and general deficiency—plus how absorption and dosage really work.",
    featured: false,
    keyTakeaways: [
      "Match the form to the goal rather than chasing a single “best” version.",
      "Citrate and glycinate (bisglycinate) are the strongest everyday choices for raising body magnesium; oxide is poorly absorbed and mainly useful as a laxative or antacid.",
      "L-threonate has the most specific recent human data for cognitive performance and some sleep measures.",
      "Elemental magnesium dose, timing, food, and individual tolerance matter more than marketing claims about “superior” absorption.",
      "Stay at or below ~350 mg elemental magnesium from supplements per day unless advised otherwise; check the Supplement Facts panel for the elemental amount.",
    ],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "# Types of Magnesium: Benefits, Absorption, and Which Form Fits Your Goals",
          "Magnesium supports more than 800 enzymatic reactions, including energy production, muscle and nerve function, blood glucose control, blood pressure regulation, and the synthesis of DNA, RNA, and glutathione. An adult body holds roughly 25 g of magnesium (about half in bone, most of the rest in soft tissue). Less than 1% circulates in blood, so a standard serum test can miss mild shortfalls.",
          "Roughly half of U.S. adults fall short of recommended intakes from food alone. Higher-risk groups include people with GI conditions that impair absorption (Crohn’s, celiac), type 2 diabetes, alcohol dependence, older adults, those on long-term diuretics or proton-pump inhibitors, people after bariatric surgery, and anyone under chronic stress or eating a highly processed diet.",
        ],
      },
      {
        heading: "Summary comparison",
        paragraphs: [],
        table: {
          headers: [
            "Form",
            "Elemental %",
            "Absorption",
            "Best For",
            "GI Tolerance",
            "Evidence Strength",
          ],
          rows: [
            [
              "Glycinate / Bisglycinate",
              "10–14%",
              "Good",
              "Sleep, daily repletion, sensitive stomach",
              "Excellent",
              "Solid for tolerance & general use",
            ],
            [
              "Citrate",
              "11–16%",
              "Good–Very Good",
              "General deficiency, occasional constipation",
              "Good",
              "Strong absorption data",
            ],
            [
              "Oxide",
              "~60%",
              "Low (~4%)",
              "Laxative, antacid, low-cost dosing",
              "Fair–Poor",
              "Well-studied as laxative",
            ],
            [
              "L-Threonate",
              "7–8%",
              "Good (brain-focused)",
              "Cognition, memory, sleep quality",
              "Good",
              "Strongest recent RCTs for brain/sleep",
            ],
            [
              "Malate",
              "11–15.5%",
              "Good",
              "Energy & muscle support",
              "Good",
              "Modest / mostly marketing",
            ],
            [
              "Taurate",
              "~9%",
              "Good",
              "Cardiovascular interest",
              "Good",
              "Limited human outcome data",
            ],
            [
              "Acetyl-taurate",
              "~7%",
              "Good",
              "Premenstrual support",
              "Good",
              "Specific positive trial",
            ],
            [
              "Chloride",
              "12–25%",
              "Good",
              "Liquid forms, general support",
              "Moderate",
              "Adequate absorption data",
            ],
          ],
        },
      },
      {
        heading: "Quick Guide: Which Form for Which Goal",
        paragraphs: [],
        bullets: [
          "General deficiency or daily support → Glycinate or citrate",
          "Sleep → Glycinate or L-threonate",
          "Cognitive / memory support → L-threonate",
          "Occasional constipation → Citrate (or oxide at higher single doses)",
          "Energy / muscle recovery interest → Malate (or any well-absorbed form)",
          "Cardiovascular interest → Any well-absorbed form (citrate or glycinate)",
          "Premenstrual comfort → Acetyl-taurate",
        ],
      },
      {
        heading: "Magnesium Glycinate (Bisglycinate)",
        paragraphs: [
          "Magnesium bound to the amino acid glycine. It is absorbed through more than one pathway, is well tolerated at typical supplemental doses, and produces less of the loose-stool effect seen with oxide or higher-dose citrate. This makes it the most popular choice for nightly or ongoing use. Elemental content per capsule is lower, so servings are often larger. Glycine itself has some independent calming and sleep-support research.",
        ],
      },
      {
        heading: "Magnesium Citrate",
        paragraphs: [
          "Paired with citric acid. It dissolves well, is reliably absorbed in human comparisons, and is relatively inexpensive. The citrate component helps keep magnesium soluble and can contribute a mild osmotic effect useful for occasional constipation. At doses under ~350 mg elemental it rarely causes meaningful GI issues for most people.",
        ],
      },
      {
        heading: "Magnesium Oxide",
        paragraphs: [
          "Highest elemental percentage (~60%) and lowest cost. Multiple human studies show low fractional absorption, around 4% in one frequently cited comparison. Unabsorbed magnesium stays in the gut and draws water in—explaining its long use as a laxative or antacid. It is not the preferred form when the goal is raising systemic magnesium levels.",
        ],
      },
      {
        heading: "Magnesium L-Threonate",
        paragraphs: [
          "Designed to raise brain magnesium levels. A 2024 randomized controlled trial found improvements in objective deep and REM sleep measures plus subjective daytime functioning. A 2025/2026 randomized trial reported gains in overall cognitive scores (especially working and episodic memory), reaction time, and some sleep-related measures after six weeks. Elemental content is lower; the advantage is brain delivery.",
        ],
      },
      {
        heading: "Magnesium Malate",
        paragraphs: [
          "Combined with malic acid. Frequently marketed for energy and muscle support. Well absorbed as an organic salt, but human evidence for unique benefits is limited. Recent data do not support magnesium as a reliable fix for muscle cramps.",
        ],
      },
      {
        heading: "Magnesium Taurate, Orotate, and Acetyl-Taurate",
        paragraphs: [
          "Taurate is promoted for heart health (human outcome data remain thin). Orotate has a long marketing history with incomplete evidence. Acetyl-taurate showed broad improvements in premenstrual symptoms in a dedicated trial.",
        ],
      },
      {
        heading: "Magnesium Chloride and Carbonate",
        paragraphs: [
          "Chloride is highly soluble (available in liquids). Carbonate acts mainly as an antacid and is not first-line for correcting deficiency.",
        ],
      },
      {
        heading: "Absorption Reality Check",
        paragraphs: [
          "Organic salts (citrate, glycinate, malate, etc.) generally outperform oxide on absorption markers. Absorption is influenced more by dose size, baseline status, stomach acid, meal composition, and gut health than by the salt alone. Large single doses reduce fractional absorption; taking with food usually improves tolerance.",
        ],
      },
      {
        heading: "Gastrointestinal Side Effects",
        paragraphs: [
          "Doses of 350 mg elemental magnesium or less from common forms rarely produce meaningful GI increases versus placebo. Effects that occur are usually mild and reduced by splitting the dose or taking with food. Oxide and higher-dose citrate are more likely to loosen stools.",
        ],
      },
      {
        heading: "How Much and How to Take It",
        paragraphs: [
          "NIH RDA: 400 mg/day (men) and 310 mg/day (women) ages 19–30; 420 mg and 320 mg for ages 31+. These include food. The 350 mg/day UL applies only to supplemental magnesium. Most products supply 100–400 mg elemental per day—always check the Supplement Facts panel. Consistent daily use for 2–4 weeks is typical before noticeable differences. For sleep, 200–400 mg elemental (often glycinate) 30–60 minutes before bed is the common range.",
        ],
      },
      {
        heading: "Food Sources Still Matter",
        paragraphs: [
          "Leafy greens, legumes, nuts, seeds, and whole grains are the richest sources. Most people still benefit from a supplement if diet falls short.",
        ],
      },
      {
        heading: "What the Evidence Supports",
        paragraphs: [],
        bullets: [
          "Sleep: Modest benefits in trials (including recent L-threonate and glycinate data).",
          "Cognition: L-threonate has the clearest recent randomized data.",
          "Constipation: Oxide has the most direct trial support; citrate is widely used.",
          "Muscle cramps / weight loss: Weak or absent evidence.",
          "Stress/anxiety: Limited quality evidence.",
        ],
      },
      {
        heading: "Interactions and Safety",
        paragraphs: [
          "Separate from bisphosphonates and certain antibiotics by hours. Can interact with some blood-pressure medications. Long-term PPIs and diuretics affect magnesium status. Avoid or use only under supervision with kidney disease. Discuss higher doses in pregnancy.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [],
        bullets: [
          "Glycinate or citrate for sleep? Glycinate is popular for tolerance; L-threonate has stronger recent sleep-architecture data.",
          "Can I take it every day? Yes, within RDA ranges.",
          "Does it interact with antibiotics? Yes—separate tetracyclines and quinolones by at least two hours.",
          "Is it safe in pregnancy? RDA levels are considered safe; higher doses need medical clearance.",
          "Do Epsom salt baths raise magnesium levels? Evidence for meaningful absorption is weak.",
        ],
      },
      {
        heading: "The Bottom Line",
        paragraphs: [
          "Citrate and glycinate are the strongest everyday choices for most people. L-threonate stands out for targeted cognitive and sleep goals. Oxide is mainly a laxative option. Prioritize matching the form to your goal, confirming the elemental dose, and consulting a professional for kidney issues or higher-dose use.",
          "This article is for general educational purposes and is not medical advice. Talk to a healthcare professional before starting any new supplement.",
          "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.",
        ],
      },
    ],
    labelChecklist: [
      "Read the form in parentheses next to magnesium, such as glycinate, citrate, L-threonate or oxide.",
      "Find the elemental magnesium amount per serving, not the compound weight.",
      "Stay within 350 mg of supplemental elemental magnesium per day unless a clinician advises otherwise.",
      "Check Other Ingredients for fillers, colors and additives.",
      "Look for an independent seal such as USP, NSF or Informed Choice.",
    ],
    amazonPattern: {
      title: "Magnesium glycinate and citrate on Amazon",
      description: "Compare the elemental magnesium per serving on each Supplement Facts panel before you compare prices.",
      searchQuery: "magnesium glycinate citrate supplement elemental",
      buttonLabel: "Search Magnesium Glycinate on Amazon",
    },
  },
  {
      slug: "top-essential-minerals-human-health-magnesium-calcium-iron",
      title: "The Top Essential Minerals for Human Health: Why They Matter and How to Get Enough",
      shortTitle: "Essential Minerals",
      category: "minerals",
      categoryLabel: "Minerals",
      readTime: "13 min read",
      updatedAt: "December 2026",
      summary: "Essential minerals power everything from energy production and bone strength to immune function and heart rhythm. See which ones most people fall short on and how to prioritize them.",
      featured: false,
      keyTakeaways: [
        "Magnesium, calcium, iron, zinc, and potassium are consistently ranked among the most critical minerals due to their wide-ranging roles and common dietary shortfalls.",
        "Magnesium is involved in more than 800 enzymatic reactions and is underconsumed by roughly half of adults in many Western countries.",
        "Calcium is foundational for bone health and is among the minerals with the highest global rates of inadequate intake.",
        "Iron deficiency remains the most common nutritional deficiency worldwide and the leading cause of anemia.",
        "Prioritize food sources first; supplementation is useful for correcting documented gaps or higher-risk situations but is not a substitute for a varied diet.",
        "Always check elemental amounts on supplement labels and consult a clinician before high-dose use, especially with kidney disease or interacting medications.",
      ],
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "# The Top Essential Minerals for Human Health: Why They Matter and How to Get Enough",
            "Essential minerals are inorganic nutrients the body cannot produce on its own. They act as cofactors in hundreds of enzymatic reactions, form structural components of bones and teeth, help maintain fluid balance and nerve signaling, support oxygen transport, and regulate blood pressure and blood sugar. Without adequate amounts, virtually every system is affected.",
            "There is no single “most important” mineral — each plays unique and non-interchangeable roles. However, certain minerals stand out because of the breadth of their functions, the prevalence of shortfalls, and the strength of evidence linking status to health outcomes. Recent global analyses show that more than half the world’s population has inadequate intakes of several key micronutrients, with iodine, calcium, and iron among the most widespread gaps. In high-income countries, magnesium and potassium are among the most commonly underconsumed minerals.",
          ],
        },
        {
          heading: "Summary comparison",
          paragraphs: [],
          table: {
            headers: [
              "Mineral",
              "Primary Roles",
              "Approx. Adult RDA",
              "Common Deficiency Risk",
              "Key Food Sources",
              "Notable Evidence Notes",
            ],
            rows: [
              [
                "Magnesium",
                "800+ enzyme reactions, energy, muscle/nerve function, blood pressure, bone",
                "310–420 mg",
                "High (≈50% of adults in many populations)",
                "Leafy greens, nuts, seeds, legumes, whole grains",
                "Strong links to blood pressure, blood sugar, and sleep in deficient individuals",
              ],
              [
                "Calcium",
                "Bone and teeth structure, muscle contraction, nerve signaling",
                "1,000–1,200 mg",
                "Very high globally (≈66% inadequate intake)",
                "Dairy, fortified plant milks, leafy greens, tofu, sardines",
                "Essential for peak bone mass and fracture prevention",
              ],
              [
                "Iron",
                "Oxygen transport (hemoglobin), energy metabolism, immune function",
                "8 mg (men), 18 mg (premenopausal women)",
                "Extremely high worldwide (leading cause of anemia)",
                "Red meat, poultry, fish, beans, lentils, fortified grains",
                "Deficiency impairs cognition, energy, and pregnancy outcomes",
              ],
              [
                "Zinc",
                "Immune function, wound healing, protein synthesis, DNA, taste/smell",
                "8–11 mg",
                "Moderate to high in some groups",
                "Meat, shellfish, legumes, seeds, nuts",
                "Critical for immune response and growth",
              ],
              [
                "Potassium",
                "Fluid balance, nerve signals, muscle contraction, blood pressure",
                "2,600–3,400 mg (AI)",
                "Very high (most people fall short)",
                "Fruits, vegetables, legumes, dairy, potatoes",
                "Strong evidence for blood pressure reduction",
              ],
              [
                "Iodine",
                "Thyroid hormone production, metabolism, brain development",
                "150 μg",
                "Very high globally (≈68% inadequate)",
                "Iodized salt, seafood, dairy, seaweed",
                "Critical in pregnancy for fetal brain development",
              ],
            ],
          },
        },
        {
          heading: "Magnesium: The Broad-Spectrum Cofactor",
          paragraphs: [
            "Magnesium participates in more than 800 enzymatic reactions, including those that produce ATP (cellular energy), synthesize DNA and RNA, regulate muscle contraction and relaxation, and support nerve signaling. An adult body contains roughly 25 g, with the majority stored in bone and soft tissue. Because less than 1% circulates in blood, standard serum tests often miss mild deficiency.",
            "Roughly half of adults in the United States and many other countries consume less than the recommended amount from food. Higher-risk groups include people with gastrointestinal disorders, type 2 diabetes, alcohol dependence, older adults, and those taking long-term diuretics or proton-pump inhibitors. Observational and interventional data link better magnesium status to healthier blood pressure, improved blood-sugar control in people with diabetes or prediabetes, and modest benefits for sleep quality when deficiency is present.",
          ],
        },
        {
          heading: "Calcium: Structural and Signaling Mineral",
          paragraphs: [
            "Nearly all body calcium is stored in bone and teeth, where it provides structural strength. The small circulating fraction is essential for muscle contraction, nerve transmission, blood clotting, and cellular signaling. Global modeling studies estimate that about two-thirds of the world’s population has inadequate calcium intake from food. Low lifelong intake contributes to reduced peak bone mass and higher fracture risk later in life. Adequate calcium, paired with vitamin D and weight-bearing activity, remains a cornerstone of bone-health strategies.",
          ],
        },
        {
          heading: "Iron: Oxygen Transport and Energy",
          paragraphs: [
            "Iron is required to form hemoglobin (the oxygen-carrying protein in red blood cells) and myoglobin (in muscle). It also supports energy metabolism and immune function. Iron deficiency is the most prevalent nutritional deficiency worldwide and the leading cause of anemia. Women of reproductive age, pregnant women, infants, and people in low-resource settings are at highest risk. Consequences include fatigue, impaired cognitive function, reduced work capacity, and adverse pregnancy outcomes. Heme iron from animal foods is more readily absorbed than non-heme iron from plants; vitamin C enhances non-heme absorption.",
          ],
        },
        {
          heading: "Zinc: Immune and Cellular Integrity",
          paragraphs: [
            "Zinc is a cofactor for hundreds of enzymes and is required for immune cell function, wound healing, protein and DNA synthesis, and normal growth and development. It also supports taste and smell. While overt deficiency is less common in high-income countries than iron deficiency, marginal status can still impair immune responses, especially in older adults or people with poor dietary diversity. Meat, shellfish, legumes, seeds, and nuts are the richest sources.",
          ],
        },
        {
          heading: "Potassium: Blood Pressure and Fluid Balance",
          paragraphs: [
            "Potassium is the primary intracellular cation and is critical for maintaining fluid balance, transmitting nerve impulses, and supporting muscle contraction (including the heart). Higher potassium intake is consistently associated with lower blood pressure, particularly in people with hypertension or high sodium intake. Most people worldwide fall well short of the Adequate Intake (approximately 2,600–3,400 mg/day). Fruits, vegetables, legumes, and dairy products are the main dietary sources.",
          ],
        },
        {
          heading: "Iodine: Thyroid and Developmental Mineral",
          paragraphs: [
            "Iodine is essential for the synthesis of thyroid hormones, which regulate metabolism, growth, and brain development. Inadequate iodine intake affects an estimated 68% of the global population according to recent modeling. Severe deficiency during pregnancy can impair fetal brain development. Iodized salt has been one of the most successful public-health interventions for reducing iodine deficiency disorders.",
          ],
        },
        {
          heading: "How to Prioritize and Meet Needs",
          paragraphs: [
            "1. Build a varied whole-food diet first. Leafy greens, nuts, seeds, legumes, whole grains, dairy or fortified alternatives, lean meats or fish, and iodized salt cover the majority of mineral needs for most people.",
            "2. Address the highest-risk gaps. In many populations these are magnesium, calcium, iron (especially for women), potassium, and iodine.",
            "3. Consider testing and targeted supplementation when indicated. Serum or other markers can help identify true deficiency. Supplements are most useful for correcting documented shortfalls or in higher-risk situations (pregnancy, malabsorption, restricted diets).",
            "4. Watch interactions and upper limits. High-dose single minerals can compete with others for absorption (e.g., high calcium or zinc with magnesium or iron). People with kidney disease should not supplement without medical supervision.",
          ],
        },
        {
          heading: "Food-First Strategies That Work",
          paragraphs: [],
          bullets: [
            "Aim for several servings of vegetables and legumes daily (magnesium, potassium, iron, folate).",
            "Include nuts or seeds as snacks or toppings (magnesium, zinc).",
            "Choose whole grains over refined grains (magnesium, iron, zinc).",
            "Use iodized salt in moderation or include seafood/dairy if appropriate.",
            "Pair plant iron sources with vitamin C-rich foods to improve absorption.",
          ],
        },
        {
          heading: "What the Evidence Supports",
          paragraphs: [
            "Large-scale dietary modeling and national surveys consistently show that inadequate intakes of calcium, iron, iodine, magnesium, and potassium are widespread. Intervention trials demonstrate clear benefits of correcting deficiency (e.g., iron for anemia, iodine for thyroid function, magnesium and potassium for blood pressure in deficient or hypertensive individuals). Benefits of supplementation in people who already meet requirements are smaller or absent for most outcomes.",
          ],
        },
        {
          heading: "Safety and Interactions",
          paragraphs: [
            "Excessive supplemental intake of any mineral can cause harm. Iron and zinc have relatively low upper limits and can cause gastrointestinal distress or impair absorption of other minerals. People with kidney impairment must be especially cautious with magnesium, potassium, and phosphorus. Calcium supplements have been linked in some studies to cardiovascular concerns at high doses, though dietary calcium appears safe. Always separate mineral supplements from certain medications (e.g., antibiotics, thyroid hormone, bisphosphonates) as directed by a clinician or pharmacist.",
          ],
        },
        {
          heading: "Frequently asked questions",
          paragraphs: [],
          bullets: [
            "Is there one mineral that is more important than the others? No. Each essential mineral has unique roles that cannot be fully compensated by another. Magnesium, calcium, and iron are frequently highlighted because of the combination of broad physiological impact and high rates of inadequate intake.",
            "Should everyone take a multimineral supplement? Not necessarily. Most people benefit more from improving diet quality. Targeted supplementation is reasonable when intake is clearly low, lab results show deficiency, or specific life stages or conditions increase needs.",
            "Which mineral deficiency is most common? Globally, iron deficiency (and resulting anemia) remains the most prevalent. Inadequate intakes of iodine, calcium, and magnesium are also extremely widespread.",
            "Can I get all essential minerals from food? Yes, for the large majority of healthy people eating a varied diet. Fortified foods and, when needed, supplements help close remaining gaps.",
            "How do I know if I’m low in a mineral? Symptoms are often nonspecific (fatigue, muscle cramps, poor sleep, weakened immunity). Blood or other specialized tests can help, but some minerals (especially magnesium) are not well reflected by standard serum levels. Dietary assessment and clinical context matter.",
          ],
        },
        {
          heading: "The Bottom Line",
          paragraphs: [
            "Magnesium, calcium, iron, zinc, potassium, and iodine rank among the most consequential essential minerals because of their wide-ranging functions and the frequency of dietary shortfalls. The highest-leverage strategy for most people is a food-first approach emphasizing vegetables, legumes, nuts, seeds, whole grains, and appropriate animal or fortified sources, with targeted supplementation used to correct identified gaps. Consult a healthcare professional before starting high-dose mineral supplements, particularly if you have kidney disease, take medications, or are pregnant.",
            "This article is for general educational purposes and is not medical advice. Talk to a healthcare professional before starting any new supplement.",
            "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.",
          ],
        },
      ],
      labelChecklist: [
        "Check the mineral name and the form in parentheses, such as citrate, glycinate or carbonate.",
        "Compare the elemental amount per serving with the Daily Value, not the compound weight.",
        "Note the iron and zinc amounts, which can be harmful in excess, and keep them within the stated upper limits.",
        "Read Other Ingredients for fillers, colors and added minerals you may not need.",
        "Look for an independent seal such as USP, NSF or Informed Choice.",
      ],
      amazonPattern: {
        title: "Multi-mineral supplements on Amazon",
        description: "Compare elemental amounts per serving across labels before you compare prices, and avoid stacking several products that overlap.",
        searchQuery: "essential minerals supplement elemental magnesium calcium zinc",
        buttonLabel: "Search Mineral Supplements on Amazon",
      },
    },
  {
      slug: "creatine-monohydrate-guide-2026",
      title: "Creatine Monohydrate Guide 2026: Benefits, Daily Dosing, and Powder vs. Gummies",
      shortTitle: "Creatine Monohydrate",
      category: "daily-foundations",
      categoryLabel: "Daily Foundations",
      readTime: "6 min read",
      updatedAt: "December 2026",
      summary: "Plain creatine monohydrate at 3 to 5 grams a day is the best-supported form for strength and recovery, for men and women. Here is how to dose it and how to read the label.",
      featured: false,
      keyTakeaways: [
        "Plain creatine monohydrate at 3 to 5 grams a day is the best-supported form.",
        "A loading phase is optional. Consistent daily dosing reaches similar muscle stores in about three to four weeks.",
        "Women can use the same daily dose as men.",
        "On gummies especially, check the Supplement Facts panel for the full gram amount.",
      ],
      sections: [
        {
          heading: "What creatine monohydrate does",
          paragraphs: [
            "Creatine monohydrate is one of the most studied sports supplements. Muscles use it to regenerate ATP, the short-burst energy used in strength and sprint work. Research supports benefits for strength, training output and recovery in both men and women.",
          ],
        },
        {
          heading: "Dose and timing",
          paragraphs: [
            "Most healthy adults take 3 to 5 grams of creatine monohydrate once a day, at any consistent time. A high-dose loading phase is optional. The daily dose reaches similar muscle stores over about three to four weeks, with less stomach upset than loading.",
          ],
        },
        {
          heading: "Creatine for women",
          paragraphs: [
            "Creatine works for women as well as men. It supports strength and exercise recovery, and it does not by itself cause bulky muscle gain. The same 3 to 5 gram daily dose applies.",
          ],
        },
        {
          heading: "Powder, capsules or gummies",
          paragraphs: [
            "All three formats work if they deliver a full 3 to 5 grams of creatine monohydrate per serving. Check the Supplement Facts panel for the gram amount. Unflavored powder is usually the simplest option and often the least expensive per gram.",
          ],
          table: {
            headers: [
              "Format",
              "Ease of dosing (3 to 5 g)",
              "Added sugar",
              "Dose reliability",
            ],
            rows: [
              [
                "Unflavored powder",
                "One measured scoop",
                "None",
                "High when the label lists a full dose",
              ],
              [
                "Capsules or tablets",
                "Often 4 to 7 pills a day",
                "None",
                "High when the label lists a full dose",
              ],
              [
                "Gummies",
                "Several gummies a day",
                "Varies; read the label",
                "Varies; look for independent testing",
              ],
            ],
          },
        },
        {
          heading: "Starting safely",
          paragraphs: [],
          bullets: [
            "Choose a product whose Supplement Facts panel lists only creatine monohydrate, or that carries an independent testing seal.",
            "Take 3 to 5 grams daily in water, coffee or a shake.",
            "Drink normal amounts of fluid. Talk to a doctor first if you have kidney disease.",
            "No cycling is needed at standard daily doses.",
          ],
        },
        {
          heading: "Frequently asked questions",
          paragraphs: [],
          bullets: [
            "How much should you take daily? Most healthy adults take 3 to 5 grams once a day. Loading is optional.",
            "Is creatine good for women? Yes. It supports strength and recovery on the same daily dose as men.",
            "Are gummies as effective as powder? Only if they deliver a full 3 to 5 grams per serving and pass independent testing. Powder is usually simpler and cheaper per gram.",
            "Do you need to cycle off? Healthy adults generally do not need to at standard doses. Anyone with kidney disease should check with a physician first.",
          ],
        },
      ],
      labelChecklist: [
        "Check that creatine monohydrate is the only creatine listed and that no other active ingredients are blended in.",
        "Confirm the gram amount per serving, not just the serving weight.",
        "Look for independent testing from a recognized lab or seal.",
        "Compare the cost per gram of creatine, not the price per container.",
        "Be cautious of proprietary blends that claim faster results without listing amounts.",
      ],
      amazonPattern: {
        title: "Creatine monohydrate on Amazon",
        description: "Compare grams of creatine monohydrate per serving before you compare prices.",
        searchQuery: "creatine monohydrate powder unflavored",
        buttonLabel: "Search Creatine Monohydrate on Amazon",
      },
    },
  {
      slug: "how-to-choose-a-multivitamin-2026",
      title: "How to Choose a Multivitamin in 2026: Testing, Iron, and Format",
      shortTitle: "Choose a Multivitamin",
      category: "daily-foundations",
      categoryLabel: "Daily Foundations",
      readTime: "6 min read",
      updatedAt: "December 2026",
      summary: "Pick a multivitamin by testing, life stage and format rather than brand hype. Here is what to check on the label.",
      featured: false,
      keyTakeaways: [
        "Third-party testing checks that a product contains what its label says and screens for contaminants.",
        "Iron belongs in a multivitamin only when you need it. Premenopausal women may need it; men and postmenopausal women usually should avoid extra iron unless bloodwork shows a deficiency.",
        "Capsules and tablets usually cover more nutrients per serving than gummies, which often leave out iron and calcium and may contain added sugar.",
        "Add up nutrients across all your supplements, especially vitamin D, magnesium and B12.",
      ],
      sections: [
        {
          heading: "Why testing matters",
          paragraphs: [
            "The FDA does not approve dietary supplements for effectiveness before they are sold. Independent testing checks what is actually in the bottle against the Supplement Facts panel and screens for contaminants. Look for a recognized testing seal or a published certificate of analysis.",
          ],
        },
        {
          heading: "Match the formula to your life stage",
          paragraphs: [],
          bullets: [
            "Premenopausal women: formulas with iron and folate can fit, depending on diet and bloodwork.",
            "Men and postmenopausal women: usually choose iron-free formulas unless a clinician has found a deficiency.",
            "Older adults: check vitamin B12 and vitamin D status with a clinician before choosing a high-dose formula.",
          ],
        },
        {
          heading: "Choose the format",
          paragraphs: [
            "Pills are the most common format. Gummies are easier to take consistently, but they usually leave out iron and calcium and often contain added sugar. Check the amount of each nutrient per serving, not just the number of vitamins listed.",
          ],
        },
        {
          heading: "Avoid double-dosing",
          paragraphs: [
            "Many people already take vitamin D3, magnesium or B12 separately. Add up the amounts from every product you take, and stay within the tolerable upper intake level for each nutrient, especially vitamin A, iron and zinc.",
          ],
        },
        {
          heading: "Frequently asked questions",
          paragraphs: [],
          bullets: [
            "Is a multivitamin necessary? For many adults on a varied diet, not necessarily. A blood test or diet review can show which gaps matter.",
            "Do women need iron in a multivitamin? Premenopausal women often need more iron than men. Whether a supplement helps depends on diet and bloodwork.",
            "Are gummies as good as capsules? They are easier to take, but they usually cover fewer nutrients and can add sugar.",
            "How do I check testing? Look for a seal on the label or a certificate of analysis on the brand's website.",
          ],
        },
      ],
      labelChecklist: [
        "Look for an independent testing seal or a published certificate of analysis.",
        "Check the amount of iron, and only choose an iron-containing formula if you need one.",
        "Compare each nutrient per serving against the Daily Value.",
        "Count the serving size: some formulas require several capsules a day.",
        "Add up overlapping nutrients from your other supplements.",
      ],
      amazonPattern: {
        title: "Third-party tested multivitamins on Amazon",
        description: "Filter for independently tested products and compare nutrient amounts per serving.",
        searchQuery: "third party tested multivitamin",
        buttonLabel: "Search Third-Party Tested Multivitamins on Amazon",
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
