export const SITE_CONFIG = {
  name: "VitaminsandSupplement.com",
  tagline: "Forms and labels first. Product patterns second.",
  /**
   * Single setting for the Amazon Associates tracking tag.
   * Swap this placeholder for your live Associates tag before relying on commissions.
   */
  associatesTag: "vitaminsandsupplement-20",
  contactEmail: "editorial@vitaminsandsupplement.com",
  lastReviewed: "December 2026",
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
