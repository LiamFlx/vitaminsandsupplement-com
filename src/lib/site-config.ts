export const SITE_CONFIG = {
  name: "VitaminsandSupplement.com",
  tagline: "Forms and labels first. Product patterns second.",
  /**
   * Single setting for the Amazon Associates tracking tag.
   */
  associatesTag: "thebest07bf-20",
  contactEmail: "editorial@vitaminsandsupplement.com",
  lastReviewed: "December 2026",
  /** ISO date of the last editorial pass: sitemap <lastmod> and schema dateModified. */
  reviewedOn: "2026-12-20",
} as const;

/**
 * Builds a paid Amazon search URL using the single Associates tag setting.
 * Links point to specific label patterns (e.g. form + verification), never fake brand rankings.
 */
export function buildAmazonSearchUrl(searchQuery: string): string {
  const params = new URLSearchParams({
    k: searchQuery,
    tag: SITE_CONFIG.associatesTag,
  });
  return `https://www.amazon.com/s?${params.toString()}`;
}

/**
 * Appends the single Associates tag setting to a direct Amazon product URL.
 */
export function buildAmazonProductUrl(productUrl: string): string {
  const url = new URL(productUrl);
  url.searchParams.set("tag", SITE_CONFIG.associatesTag);
  return url.toString();
}

/**
 * Builds a direct Amazon /dp/<ASIN> URL with the Associates tag.
 */
export function buildAmazonDpUrl(asin: string): string {
  return `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(SITE_CONFIG.associatesTag)}`;
}

/**
 * Builds the official Amazon product image URL for a given ASIN.
 */
export function buildAmazonAsinImageUrl(asin: string): string {
  return `https://images-na.ssl-images-amazon.com/images/P/${encodeURIComponent(asin)}.01._SCLZZZZZZZ_.jpg`;
}
