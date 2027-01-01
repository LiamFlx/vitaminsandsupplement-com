/**
 * Per-page search metadata and JSON-LD, shared by every route's `head()`.
 *
 * Each page gets a unique <title>, meta description, canonical URL and share
 * metas (og:title/description/url/type, twitter:title/description). The
 * platform head injector keeps these and only supplies the share image and
 * twitter:card (see PAGE_OWNED_SHARE_KEYS in scripts/grok-pwa-shared.mjs).
 *
 * JSON-LD entities reference each other by @id so search engines and LLMs
 * resolve one Organization and one WebSite across the whole site.
 */
import { SITE_CONFIG } from "@/lib/site-config";

export const SITE_URL = "https://vitaminsandsupplement.com";
export const SITE_NAME = SITE_CONFIG.name;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_URL = `${SITE_URL}/icon-512.png`;
const OG_IMAGE_URL = `${SITE_URL}/og.jpg`;

type JsonLd = Record<string, unknown>;

export interface SeoInput {
  /** Page title without the brand suffix; the suffix is added unless `exactTitle`. */
  title: string;
  exactTitle?: boolean;
  /** 120–160 characters: a direct answer to the page's main query. */
  description: string;
  /** Path starting with "/", used for the canonical URL and og:url. */
  path: string;
  ogType?: "website" | "article";
  /** JSON-LD nodes for this page; combined into one @graph script. */
  jsonLd?: JsonLd[];
  /** Keep the page out of search results (e.g. not-found states). */
  noindex?: boolean;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
}

/** Builds the `head()` return value for a route. */
export function seoHead({
  title,
  exactTitle,
  description,
  path,
  ogType = "website",
  jsonLd = [],
  noindex,
}: SeoInput) {
  // Brand suffix only while the whole title stays inside Google's ~65-character display.
  const branded = `${title} | ${SITE_NAME}`;
  const fullTitle = exactTitle || branded.length > 65 ? title : branded;
  const url = absoluteUrl(path);
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: ogType },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: noindex ? [] : [{ rel: "canonical", href: url }],
    scripts: jsonLd.length
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd }),
          },
        ]
      : [],
  };
}

/* ---------- Entity builders ---------- */

export function organizationLd(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
    email: SITE_CONFIG.contactEmail,
    description:
      "Independent, label-first reference that explains supplement chemical forms, elemental doses and Supplement Facts panels. No paid rankings or brand placements.",
    publishingPrinciples: `${SITE_URL}/methodology`,
    ethicsPolicy: `${SITE_URL}/affiliate-disclosure`,
  };
}

export function websiteLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
      "Label-first guides to vitamins and supplements: chemical forms, elemental doses, and how to read a Supplement Facts panel.",
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/guides?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageLd({
  path,
  name,
  description,
  type = "WebPage",
  extra = {},
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  extra?: JsonLd;
}): JsonLd {
  const url = absoluteUrl(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    dateModified: SITE_CONFIG.reviewedOn,
    breadcrumb: { "@id": `${url}#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE_URL },
    ...extra,
  };
}

/** Trail of [name, path] pairs; Home is prepended. */
export function breadcrumbLd(path: string, trail: Array<[string, string]>): JsonLd {
  const items: Array<[string, string]> = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map(([name, itemPath], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(itemPath),
    })),
  };
}

export interface Faq {
  question: string;
  answer: string;
}

export function faqLd(path: string, faqs: Faq[]): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function itemListLd(
  path: string,
  name: string,
  items: Array<{ name: string; path: string }>,
): JsonLd {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
