import type { CategoryId } from "./guides";

export interface GuideSummary {
  slug: string;
  title: string;
  shortTitle: string;
  category: CategoryId;
  categoryLabel: string;
  readTime: string;
  updatedAt: string;
  summary: string;
  featured: boolean;
}

export const GUIDE_INDEX: GuideSummary[] = [
  {
    "slug": "magnesium-forms",
    "title": "Magnesium Forms Explained: Reading Beyond the Front Label",
    "shortTitle": "Magnesium Forms",
    "category": "minerals",
    "categoryLabel": "Minerals",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "The '400 mg' on a magnesium label is rarely all absorbable. Learn how the form, the elemental amount, and blends change what you get.",
    "featured": true
  },
  {
    "slug": "glycinate-vs-citrate-vs-threonate",
    "title": "Magnesium Glycinate vs. Citrate vs. Threonate",
    "shortTitle": "Glycinate vs. Citrate vs. Threonate",
    "category": "minerals",
    "categoryLabel": "Minerals",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Glycinate, citrate, and threonate compared on gut tolerance, elemental amount, cost, and the goals each form suits.",
    "featured": true
  },
  {
    "slug": "vitamin-d3",
    "title": "Vitamin D3: Dosing, IU vs. mcg, and Blood Testing",
    "shortTitle": "Vitamin D3",
    "category": "fat-soluble-vitamins",
    "categoryLabel": "Fat-Soluble Vitamins",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "How to read IU and mcg on a vitamin D3 label, why carrier oils matter, and when a blood test beats guessing at high doses.",
    "featured": true
  },
  {
    "slug": "vitamin-d3-with-k2",
    "title": "Vitamin D3 with K2: When Pairing Makes Sense",
    "shortTitle": "Vitamin D3 with K2",
    "category": "fat-soluble-vitamins",
    "categoryLabel": "Fat-Soluble Vitamins",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "When a D3 and K2 combination makes sense, how MK-7 and MK-4 appear on labels, and who should check with a clinician first.",
    "featured": false
  },
  {
    "slug": "omega-3-labels",
    "title": "How to Read Omega-3 & Fish Oil Labels",
    "shortTitle": "Omega-3 Labels",
    "category": "omega-fatty-acids",
    "categoryLabel": "Omega Fatty Acids",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "A '1,000 mg fish oil' label rarely means 1,000 mg of omega-3s. Find the EPA and DHA amounts, check the form, and judge freshness.",
    "featured": true
  },
  {
    "slug": "multivitamins-women-over-40",
    "title": "Multivitamins for Women Over 40: What Actually Changes",
    "shortTitle": "Women Over 40 Multis",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "After 40, choose a multivitamin by iron status, B12 absorption, and sensible doses, not by the herbal blends on the front.",
    "featured": false
  },
  {
    "slug": "how-to-read-supplement-facts",
    "title": "How to Read a Supplement Facts Panel Step by Step",
    "shortTitle": "Reading a Facts Panel",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "A five-step check you can run in about 30 seconds on any supplement label, from serving-size math to proprietary blends.",
    "featured": true
  },
  {
    "slug": "third-party-testing",
    "title": "What Third-Party Testing Actually Means (USP, NSF, ConsumerLab)",
    "shortTitle": "Third-Party Testing",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "What USP, NSF, and Informed Choice actually verify, why 'GMP certified' is not the same, and what a missing seal means.",
    "featured": false
  },
  {
    "slug": "types-of-magnesium-benefits-absorption-best-forms",
    "title": "Types of Magnesium: Benefits, Absorption, and Which Form Fits Your Goals",
    "shortTitle": "Types of Magnesium",
    "category": "minerals",
    "categoryLabel": "Minerals",
    "readTime": "12 min read",
    "updatedAt": "December 2026",
    "summary": "Which magnesium forms suit sleep, brain health, constipation, and general deficiency, and how absorption and dose work.",
    "featured": false
  },
  {
    "slug": "top-essential-minerals-human-health-magnesium-calcium-iron",
    "title": "The Top Essential Minerals for Human Health: Why They Matter and How to Get Enough",
    "shortTitle": "Essential Minerals",
    "category": "minerals",
    "categoryLabel": "Minerals",
    "readTime": "13 min read",
    "updatedAt": "December 2026",
    "summary": "The essential minerals most people fall short on, what each one does, and how to decide which to prioritize.",
    "featured": false
  },
  {
    "slug": "creatine-monohydrate-guide-2026",
    "title": "Creatine Monohydrate Guide 2026: Benefits, Daily Dosing, and Powder vs. Gummies",
    "shortTitle": "Creatine Monohydrate",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Creatine monohydrate at 3 to 5 grams a day is the best-supported form for strength training. Here is how to dose and check the label.",
    "featured": false
  },
  {
    "slug": "how-to-choose-a-multivitamin-2026",
    "title": "How to Choose a Multivitamin in 2026: Testing, Iron, and Format",
    "shortTitle": "Choosing a Multivitamin",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Choose a multivitamin by testing, life stage, and format. Here is what to check on the label before you buy.",
    "featured": false
  },
  {
    "slug": "what-vitamin-supplements-should-i-take-every-day",
    "title": "What Vitamin Supplements Should I Take Every Day?",
    "shortTitle": "Daily Vitamin Supplements",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "Most healthy adults on a varied diet need no daily vitamin. Vitamin D, B12, and folate are the usual exceptions to check.",
    "featured": false
  },
  {
    "slug": "top-5-vitamin-supplements-to-take",
    "title": "What Are the Top 5 Vitamin Supplements to Take?",
    "shortTitle": "Top 5 Vitamin Supplements",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Five supplements adults most often need: vitamin D3, B12, folate, magnesium, and omega-3. Each has a specific reason and caution.",
    "featured": false
  },
  {
    "slug": "what-are-all-13-essential-vitamins",
    "title": "What Are All 13 Essential Vitamins? Roles, Sources, and Deficiency Signs",
    "shortTitle": "All 13 Essential Vitamins",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "The 13 essential vitamins, what each one does, which foods supply it, and what a shortage can look like.",
    "featured": false
  },
  {
    "slug": "top-10-supplements-to-take",
    "title": "What Are the Top 10 Supplements to Take? An Evidence-Based Ranking",
    "shortTitle": "Top 10 Supplements",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "8 min read",
    "updatedAt": "December 2026",
    "summary": "The top 10 supplements for most adults, ranked by how common the gap is, how strong the evidence is, and the safety margin.",
    "featured": false
  },
  {
    "slug": "how-to-understand-the-nutrition-facts-label",
    "title": "How to Understand the Nutrition Facts Label on Food",
    "shortTitle": "Understanding Nutrition Facts",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "How to read the Nutrition Facts label on food in a minute, and how it differs from the Supplement Facts panel.",
    "featured": false
  },
  {
    "slug": "what-percent-dv-is-high",
    "title": "What %DV Is Considered High on a Label?",
    "shortTitle": "What Counts as High %DV",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "A %DV of 20% or more is high and 5% or less is low. Here is what each level means for nutrients to limit or get enough of.",
    "featured": false
  },
  {
    "slug": "how-to-read-nutrition-labels-for-vitamins",
    "title": "How to Read Nutrition Labels for Vitamins",
    "shortTitle": "Reading Vitamin Labels",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "Check the amount, unit, %DV, form, and upper limit on any vitamin label, in that order.",
    "featured": false
  },
  {
    "slug": "why-is-there-a-cross-on-supplement-facts",
    "title": "Why Is There a Cross on Supplement Facts? The Dagger Explained",
    "shortTitle": "The Dagger on Supplement Facts",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "The cross on a Supplement Facts panel is a dagger. It means no Daily Value has been set, not that the ingredient is unsafe.",
    "featured": false
  },
  {
    "slug": "supplement-facts-tablet-uses",
    "title": "Supplement Facts Tablet Uses: Benefits, Ingredients, and Label Details",
    "shortTitle": "Supplement Tablets",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Why manufacturers choose tablets for bulky minerals and extended release, and how to read a tablet's Other Ingredients list.",
    "featured": false
  },
  {
    "slug": "supplement-facts-capsule",
    "title": "Supplement Facts Capsule Guide: Gelatin, Veggie Caps, and Uses",
    "shortTitle": "Supplement Capsules",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "Hard capsules, softgels, and liquid-filled capsules compared, and when the shell material matters for your diet.",
    "featured": false
  },
  {
    "slug": "how-to-read-food-labels-healthy-eating",
    "title": "How to Read Food Labels for Healthy Eating in 7 Steps",
    "shortTitle": "Reading Food Labels",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "A seven-step routine for reading food labels in under 30 seconds, and why the back of the package matters more than the front.",
    "featured": false
  },
  {
    "slug": "fda-supplement-facts-examples",
    "title": "FDA Supplement Facts Examples: Standard Formatting and Samples",
    "shortTitle": "Label Examples",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "Three illustrative Supplement Facts layouts, and the elements every supplement bottle must show outside the panel.",
    "featured": false
  },
  {
    "slug": "10-different-food-labels-explained",
    "title": "10 Different Food Labels Explained: What Every Claim Really Means",
    "shortTitle": "10 Food Labels",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "8 min read",
    "updatedAt": "December 2026",
    "summary": "What USDA Organic, gluten-free, low sodium, and ten other food claims legally mean, and which ones are only marketing.",
    "featured": false
  },
  {
    "slug": "vitamin-and-mineral-supplements-what-to-know",
    "title": "Vitamin and Mineral Supplements: What to Know Before You Buy",
    "shortTitle": "Supplements: What to Know",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "8 min read",
    "updatedAt": "December 2026",
    "summary": "When vitamin and mineral supplements help, when they can cause harm, and how to read a label before you buy.",
    "featured": false
  },
  {
    "slug": "vitamins-and-minerals-functions-food-sources",
    "title": "Vitamins and Minerals: Functions, Food Sources and Deficiency Risks",
    "shortTitle": "Vitamins & Minerals",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "8 min read",
    "updatedAt": "December 2026",
    "summary": "What each vitamin and key mineral does, which foods supply it, and when a supplement may be needed.",
    "featured": false
  },
  {
    "slug": "vitamins-vs-supplements-difference",
    "title": "Vitamins vs. Supplements: What Is the Difference?",
    "shortTitle": "Vitamins vs. Supplements",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "6 min read",
    "updatedAt": "December 2026",
    "summary": "A vitamin is one nutrient; a supplement is any product taken to add to your diet. Here is how to tell them apart on a label.",
    "featured": false
  },
  {
    "slug": "vitamins-and-supplements-for-men",
    "title": "Vitamins and Supplements for Men: What Adult Men Need to Know",
    "shortTitle": "Vitamins for Men",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "Most healthy men on a varied diet need few supplements. Check vitamin D, magnesium, B12, and omega-3 first, based on diet and age.",
    "featured": false
  },
  {
    "slug": "natural-supplements-list",
    "title": "Natural Supplements List: Common Options and What the Evidence Shows",
    "shortTitle": "Natural Supplements",
    "category": "daily-foundations",
    "categoryLabel": "Daily Foundations",
    "readTime": "8 min read",
    "updatedAt": "December 2026",
    "summary": "Common natural supplements, what the evidence shows for each, and the interactions and cautions to check first.",
    "featured": false
  },
  {
    "slug": "how-to-choose-an-online-vitamin-store",
    "title": "Best Online Vitamin Store: How to Choose One in 2026",
    "shortTitle": "Choosing an Online Store",
    "category": "label-literacy",
    "categoryLabel": "Label Literacy",
    "readTime": "7 min read",
    "updatedAt": "December 2026",
    "summary": "Choose an online vitamin store by its labels, named manufacturers, testing evidence, and clear shipping and return policies.",
    "featured": false
  }
];

export function getFeaturedGuideSummaries(): GuideSummary[] {
  return GUIDE_INDEX.filter((g) => g.featured);
}

export function getGuideSummariesByCategory(category: CategoryId): GuideSummary[] {
  return GUIDE_INDEX.filter((g) => g.category === category);
}
