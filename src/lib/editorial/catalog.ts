import { AMAZON_SNAPSHOT, AMAZON_SYNCED_AT } from "./amazon-snapshot.generated";
import { buildAmazonDpUrl } from "@/lib/site-config";

export type CatalogCategory =
  | "All"
  | "Magnesium"
  | "Omega-3 & Fish Oil"
  | "Vitamins"
  | "Digestive & Probiotics"
  | "Specialty & Herbs";

/** Store-owned fields (curation, badges, guide links, stored social proof). */
interface CatalogMeta {
  id: string; // ASIN
  category: Exclude<CatalogCategory, "All">;
  rating: number;
  reviews: number;
  bought: string;
  badge: string;
  guideSlug?: string;
}

/** Full product as rendered. Title, brand, price, image and availability come from the Amazon sync. */
export interface CatalogProduct extends CatalogMeta {
  title: string;
  brand: string;
  /** USD list price from Amazon, or null when no offer is currently listed. */
  price: number | null;
  image: string;
  url: string;
  available: boolean;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "All",
  "Magnesium",
  "Omega-3 & Fish Oil",
  "Vitamins",
  "Digestive & Probiotics",
  "Specialty & Herbs",
];

/** Date the Amazon data was last synced (scripts/sync-amazon.mjs). */
export const CATALOG_SYNCED_AT = AMAZON_SYNCED_AT;

const CATALOG_META: CatalogMeta[] = [
  {
    id: "B0096LYE2O",
    category: "Vitamins",
    rating: 4.8,
    reviews: 3465,
    bought: "300+ bought/mo",
    badge: "",
    guideSlug: "vitamin-d3-with-k2",
  },
  {
    id: "B0768GTHT5",
    category: "Magnesium",
    rating: 4.7,
    reviews: 29813,
    bought: "7K+ bought/mo",
    badge: "Popular",
    guideSlug: "glycinate-vs-citrate-vs-threonate",
  },
  {
    id: "B000BD0RT0",
    category: "Magnesium",
    rating: 4.6,
    reviews: 77047,
    bought: "30K+ bought/mo",
    badge: "Top Rated",
    guideSlug: "magnesium-forms",
  },
  {
    id: "B000SE5SY6",
    category: "Omega-3 & Fish Oil",
    rating: 4.8,
    reviews: 6147,
    bought: "8K+ bought/mo",
    badge: "",
    guideSlug: "omega-3-labels",
  },
  {
    id: "B00L1GHMN0",
    category: "Digestive & Probiotics",
    rating: 4.6,
    reviews: 15476,
    bought: "10K+ bought/mo",
    badge: "",
  },
  {
    id: "B000N7DP6G",
    category: "Digestive & Probiotics",
    rating: 4.6,
    reviews: 14310,
    bought: "20K+ bought/mo",
    badge: "Value Pick",
  },
  {
    id: "B0019LVGPC",
    category: "Vitamins",
    rating: 4.8,
    reviews: 8530,
    bought: "1K+ bought/mo",
    badge: "",
    guideSlug: "vitamin-d3",
  },
  {
    id: "B001LF39RE",
    category: "Omega-3 & Fish Oil",
    rating: 4.8,
    reviews: 7732,
    bought: "3K+ bought/mo",
    badge: "",
    guideSlug: "omega-3-labels",
  },
  {
    id: "B0028J6NRU",
    category: "Specialty & Herbs",
    rating: 4.6,
    reviews: 5123,
    bought: "3K+ bought/mo",
    badge: "",
  },
  {
    id: "B0019LWV92",
    category: "Specialty & Herbs",
    rating: 4.6,
    reviews: 10805,
    bought: "9K+ bought/mo",
    badge: "",
  },
  {
    id: "B07LC4VQTH",
    category: "Specialty & Herbs",
    rating: 4.7,
    reviews: 7837,
    bought: "10K+ bought/mo",
    badge: "",
  },
  {
    id: "B0D3VPJTMJ",
    category: "Magnesium",
    rating: 4.8,
    reviews: 2902,
    bought: "20K+ bought/mo",
    badge: "Best Seller",
    guideSlug: "magnesium-forms",
  },
  {
    id: "B003BHZ71G",
    category: "Specialty & Herbs",
    rating: 4.6,
    reviews: 19857,
    bought: "7K+ bought/mo",
    badge: "Best Seller",
  },
  {
    id: "B005P0XUAM",
    category: "Digestive & Probiotics",
    rating: 4.6,
    reviews: 34084,
    bought: "40K+ bought/mo",
    badge: "Best Seller",
  },
  {
    id: "B0055OUOQQ",
    category: "Specialty & Herbs",
    rating: 4.7,
    reviews: 60512,
    bought: "30K+ bought/mo",
    badge: "Top Rated",
  },
  {
    id: "B004H4A2PS",
    category: "Digestive & Probiotics",
    rating: 4.6,
    reviews: 4722,
    bought: "1K+ bought/mo",
    badge: "",
  },
  {
    id: "B0019QT9LA",
    category: "Vitamins",
    rating: 4.8,
    reviews: 14266,
    bought: "30K+ bought/mo",
    badge: "Value Pick",
    guideSlug: "vitamin-d3-with-k2",
  },
  {
    id: "B0CVNPVWNQ",
    category: "Vitamins",
    rating: 4.8,
    reviews: 2462,
    bought: "9K+ bought/mo",
    badge: "",
  },
  {
    id: "B07PSMZ3J1",
    category: "Specialty & Herbs",
    rating: 4.5,
    reviews: 6197,
    bought: "10K+ bought/mo",
    badge: "",
  },
  {
    id: "B0001VKDDM",
    category: "Vitamins",
    rating: 4.7,
    reviews: 9171,
    bought: "6K+ bought/mo",
    badge: "",
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = CATALOG_META.map((meta) => {
  const live = AMAZON_SNAPSHOT[meta.id];
  return {
    ...meta,
    title: live?.title ?? "",
    brand: live?.brand ?? "",
    price: live?.price ?? null,
    image: live?.image ?? "",
    url: buildAmazonDpUrl(meta.id),
    available: live?.available ?? false,
  };
});
