import { AMAZON_SNAPSHOT, AMAZON_SYNCED_AT } from "./amazon-snapshot.generated";
import { buildAmazonDpUrl } from "@/lib/site-config";
import type { CategoryId } from "./guides";

/**
 * Hand-matched Amazon listings for guides, categories, comparisons and the homepage helper.
 * Each list must fit the topic of the page it appears on. scripts/sync-amazon.mjs reads the
 * ASINs from this file, so run `npm run sync:amazon` after adding one.
 */
export interface LinkedProduct {
  id: string; // ASIN
  title: string;
  brand: string;
  price: number | null;
  image: string;
  url: string;
}

/**
 * Products per guide slug. An empty list is deliberate: the food-label guides are about
 * packaged food, so no supplement belongs on them.
 */
export const GUIDE_PRODUCTS: Record<string, string[]> = {
  // Glycinate, citrate, L-threonate
  "magnesium-forms": ["B000BD0RT0", "B0768GTHT5", "B0B336FCWC"],
  "glycinate-vs-citrate-vs-threonate": ["B0D3VPJTMJ", "B0768GTHT5", "B0B336FCWC"],
  "types-of-magnesium-benefits-absorption-best-forms": ["B000BD0RT0", "B0768GTHT5", "B0B336FCWC"],
  // Magnesium, calcium, iron
  "top-essential-minerals-human-health-magnesium-calcium-iron": [
    "B000BD0RT0",
    "B00IQB6VE4",
    "B00068X4IG",
  ],
  // D3 at 1,000 to 2,000 IU
  "vitamin-d3": ["B0019LVGPC", "B004GJYTF8", "B006L7Y1N8"],
  "vitamin-d3-with-k2": ["B0019QT9LA", "B072MKTGFK", "B08Q1L8ZN8"],
  "omega-3-labels": ["B000SE5SY6", "B001LF39RE", "B000NI6WHY"],
  // Women's 40+ and 50+ multivitamins
  "multivitamins-women-over-40": ["B00K5NEPHG", "B09KCCVL9V", "B0CHZDJXBV"],
  "creatine-monohydrate-guide-2026": ["B002DYIZEO", "B07978VPPH", "B0013OUOBM"],
  // With iron, professional grade, iron-free
  "how-to-choose-a-multivitamin-2026": ["B00YMSLT88", "B00FOTMGTU", "B0017187DS"],
  "what-are-all-13-essential-vitamins": ["B00YMSLT88", "B00FOTMGTU", "B001F71XAI"],
  "vitamins-and-supplements-for-men": ["B001F71XAI", "B0CHZBN2V2", "B005BD8A08"],
  // D3, B12, magnesium
  "what-vitamin-supplements-should-i-take-every-day": ["B0019LVGPC", "B005DXM32M", "B000BD0RT0"],
  // D3, B12, folic acid
  "top-5-vitamin-supplements-to-take": ["B004GJYTF8", "B005DXM32M", "B0000DJAPS"],
  // D3, omega-3, magnesium
  "top-10-supplements-to-take": ["B0019LVGPC", "B000SE5SY6", "B000BD0RT0"],
  // Single nutrient and full multivitamin panels to practise on
  "how-to-read-supplement-facts": ["B000BD0RT0", "B0019LVGPC", "B00FOTMGTU"],
  "third-party-testing": ["B00FOTMGTU", "B004GJYTF8", "B00YMSLT88"],
  // Vitamins labelled in IU/mcg and mg
  "how-to-read-nutrition-labels-for-vitamins": ["B0019LVGPC", "B005DXM32M", "B000YN3LMC"],
  // Ingredients with no Daily Value: CoQ10, ashwagandha, EPA/DHA
  "why-is-there-a-cross-on-supplement-facts": ["B0055OUOQQ", "B0DHWGVVT2", "B000SE5SY6"],
  // Tablets only
  "supplement-facts-tablet-uses": ["B012T97SDQ", "B000YN3LMC", "B00IQB6VE4"],
  // Two veggie capsules and a softgel
  "supplement-facts-capsule": ["B0768GTHT5", "B0019LVGPC", "B005P0XUAM"],
  // Multivitamin, botanical, single vitamin
  "fda-supplement-facts-examples": ["B00YMSLT88", "B0DHWGVVT2", "B0019LVGPC"],
  "vitamin-and-mineral-supplements-what-to-know": ["B00YMSLT88", "B0019LVGPC", "B000BD0RT0"],
  "vitamins-and-minerals-functions-food-sources": ["B000YN3LMC", "B00IQB6VE4", "B00YMSLT88"],
  // A vitamin, a multivitamin, a non-vitamin supplement
  "vitamins-vs-supplements-difference": ["B000YN3LMC", "B00YMSLT88", "B000SE5SY6"],
  // Ashwagandha, curcumin, psyllium
  "natural-supplements-list": ["B0DHWGVVT2", "B003C59JES", "B005P0XUAM"],
  "how-to-choose-an-online-vitamin-store": ["B004GJYTF8", "B00YMSLT88", "B000BD0RT0"],
  // Food-label guides
  "how-to-understand-the-nutrition-facts-label": [],
  "what-percent-dv-is-high": [],
  "how-to-read-food-labels-healthy-eating": [],
  "10-different-food-labels-explained": [],
};

export const CATEGORY_PRODUCTS: Record<CategoryId, string[]> = {
  minerals: ["B000BD0RT0", "B00IQB6VE4", "B00068X4IG"],
  "fat-soluble-vitamins": ["B0019LVGPC", "B0019QT9LA"],
  "omega-fatty-acids": ["B000SE5SY6", "B001LF39RE"],
  "daily-foundations": ["B00K5NEPHG", "B00YMSLT88", "B002DYIZEO"],
  "label-literacy": ["B00FOTMGTU", "B004GJYTF8"],
};

/** Glycinate, citrate and L-threonate, in the order of the comparison table. */
export const MAGNESIUM_COMPARISON_PRODUCTS = ["B000BD0RT0", "B0768GTHT5", "B0B336FCWC"];

/** Keyed by DECISION_OUTCOMES id. */
export const OUTCOME_PRODUCTS: Record<string, string[]> = {
  "sleep-gentle": ["B000BD0RT0", "B0B336FCWC"],
  "sleep-budget": ["B0768GTHT5", "B012T97SDQ"],
  "energy-d3": ["B0019QT9LA", "B072MKTGFK"],
  "energy-d3-budget": ["B004GJYTF8", "B0019LVGPC"],
  "cardio-omega": ["B001LF39RE", "B000NI6WHY"],
  "cardio-omega-budget": ["B000SE5SY6", "B001GCU6KA"],
  "women40-multi": ["B00K5NEPHG", "B00FOTMGTU"],
  "women40-multi-budget": ["B09KCCVL9V", "B0CHZDJXBV"],
};

/** Resolves ASINs to synced listings, dropping any that Amazon has no current offer for. */
export function getLinkedProducts(asins: readonly string[]): LinkedProduct[] {
  return asins.flatMap((id) => {
    const item = AMAZON_SNAPSHOT[id];
    if (!item?.available || !item.title) return [];
    const { title, brand, price, image } = item;
    return [{ id, title, brand, price, image, url: buildAmazonDpUrl(id) }];
  });
}

/** Sync date for display, e.g. "Dec 24, 2026". */
export const PRICES_AS_OF = new Date(`${AMAZON_SYNCED_AT}T00:00:00Z`).toLocaleDateString("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
