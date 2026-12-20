/*
 * Photography for guide heroes and homepage guide cards, keyed by guide slug.
 * Files live in public/images/guides/. Guides without an entry render text-only.
 */
export interface GuideImage {
  src: string;
  alt: string;
}

export const GUIDE_IMAGES: Record<string, GuideImage> = {
  "magnesium-forms": {
    src: "/images/guides/magnesium-forms.jpg",
    alt: "Two supplement bottles with glowing molecular illustrations and capsules on a stone plinth",
  },
  "vitamin-d3": {
    src: "/images/guides/vitamin-d3.jpg",
    alt: "Vitamin D3 bottle and softgels beside a blood sample and an IU-to-mcg conversion chart",
  },
  "omega-3-labels": {
    src: "/images/guides/omega-3-labels.jpg",
    alt: "Fish oil bottle with a magnifier over the Supplement Facts panel, calling out EPA and DHA",
  },
  "glycinate-vs-citrate-vs-threonate": {
    src: "/images/guides/glycinate-vs-citrate-vs-threonate.jpg",
    alt: "Three magnesium bottles, glycinate, citrate and threonate, each with a matching label and a themed prop",
  },
  "how-to-read-supplement-facts": {
    src: "/images/guides/how-to-read-supplement-facts.jpg",
    alt: "Amber supplement bottle with a magnifier over the Supplement Facts panel and numbered label checks",
  },
};

export function getGuideImage(slug: string): GuideImage | undefined {
  return GUIDE_IMAGES[slug];
}
