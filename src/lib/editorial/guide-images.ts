/*
 * Photography for guide heroes and homepage guide cards, keyed by guide slug.
 * Files live in public/images/guides/. Guides without an entry render text-only.
 */
export interface GuideImage {
  src: string;
  alt: string;
}

/** Photos shared by several guides. Each file is listed once, with what it shows. */
const PHOTO = {
  bottlesStone: {
    src: "/images/guides/supp-1.webp",
    alt: "Three supplement bottles with blank labels on a stone plinth in soft window light",
  },
  softgelsBottles: {
    src: "/images/guides/supp-2.webp",
    alt: "Amber and frosted supplement bottles, softgels and a dropper bottle on a stone shelf",
  },
  jarsCollagen: {
    src: "/images/guides/supp-3.webp",
    alt: "Daily vitamin, omega-3 and collagen jars on a stone block beside softgels and an orange",
  },
  kitchenWoman: {
    src: "/images/guides/supp-4.webp",
    alt: "A smiling woman in a bright kitchen holding a glass of water beside a multivitamin bottle",
  },
  gymBottles: {
    src: "/images/guides/supp-5.webp",
    alt: "Supplement bottles and a plant protein tub on a dark mat in a warm, sunlit room",
  },
  marbleCitrus: {
    src: "/images/guides/supp-6.webp",
    alt: "Amber bottles, a glass jar and orange slices on a marble counter with softgels",
  },
  stoneEucalyptus: {
    src: "/images/guides/supp-7.webp",
    alt: "Amber supplement bottles and softgels on a stone plinth with eucalyptus and citrus",
  },
  thorneBottle: {
    src: "/images/guides/supp-8.webp",
    alt: "A supplement bottle with a painted label against a blue and orange panel",
  },
  brandBoxes: {
    src: "/images/guides/supp-9.webp",
    alt: "Multivitamin boxes and bottles from several brands on a pale yellow background",
  },
  capsuleFruit: {
    src: "/images/guides/supp-10.webp",
    alt: "An open capsule releasing fruits and vegetables on a grey-blue background",
  },
  pillsSpill: {
    src: "/images/guides/supp-11.webp",
    alt: "Tablets and capsules spilling from a glass bottle onto a pale blue background",
  },
  capsulesBottles: {
    src: "/images/guides/supp-12.webp",
    alt: "Capsules and softgels spilling from amber, green and white bottles on a white background",
  },
  multiBottles: {
    src: "/images/guides/supp-13.webp",
    alt: "Three multivitamin bottles from different brands on a turquoise background",
  },
  tubsPedestals: {
    src: "/images/guides/supp-14.webp",
    alt: "Supplement tubs and gummy jars arranged on pastel pedestals",
  },
} as const satisfies Record<string, GuideImage>;

export const GUIDE_IMAGES: Record<string, GuideImage> = {
  // Guides with their own photography
  "magnesium-forms": {
    src: "/images/guides/magnesium-forms.webp",
    alt: "Two supplement bottles with glowing molecular illustrations and capsules on a stone plinth",
  },
  "vitamin-d3": {
    src: "/images/guides/vitamin-d3.webp",
    alt: "Vitamin D3 bottle and softgels beside a blood sample and an IU-to-mcg conversion chart",
  },
  "omega-3-labels": {
    src: "/images/guides/omega-3-labels.webp",
    alt: "Fish oil bottle with a magnifier over the Supplement Facts panel, calling out EPA and DHA",
  },
  "glycinate-vs-citrate-vs-threonate": {
    src: "/images/guides/glycinate-vs-citrate-vs-threonate.webp",
    alt: "Three magnesium bottles, glycinate, citrate and threonate, each with a matching label and a themed prop",
  },
  "how-to-read-supplement-facts": {
    src: "/images/guides/how-to-read-supplement-facts.webp",
    alt: "Amber supplement bottle with a magnifier over the Supplement Facts panel and numbered label checks",
  },

  // Guides using the shared photo library
  "vitamin-d3-with-k2": PHOTO.softgelsBottles,
  "multivitamins-women-over-40": PHOTO.kitchenWoman,
  "third-party-testing": PHOTO.brandBoxes,
  "types-of-magnesium-benefits-absorption-best-forms": PHOTO.marbleCitrus,
  "top-essential-minerals-human-health-magnesium-calcium-iron": PHOTO.capsulesBottles,
  "creatine-monohydrate-guide-2026": PHOTO.gymBottles,
  "how-to-choose-a-multivitamin-2026": PHOTO.multiBottles,
  "what-vitamin-supplements-should-i-take-every-day": PHOTO.kitchenWoman,
  "top-5-vitamin-supplements-to-take": PHOTO.jarsCollagen,
  "what-are-all-13-essential-vitamins": PHOTO.capsuleFruit,
  "top-10-supplements-to-take": PHOTO.pillsSpill,
  "how-to-understand-the-nutrition-facts-label": PHOTO.brandBoxes,
  "what-percent-dv-is-high": PHOTO.stoneEucalyptus,
  "how-to-read-nutrition-labels-for-vitamins": PHOTO.multiBottles,
  "why-is-there-a-cross-on-supplement-facts": PHOTO.thorneBottle,
  "supplement-facts-tablet-uses": PHOTO.stoneEucalyptus,
  "supplement-facts-capsule": PHOTO.capsulesBottles,
  "how-to-read-food-labels-healthy-eating": PHOTO.tubsPedestals,
  "fda-supplement-facts-examples": PHOTO.thorneBottle,
  "10-different-food-labels-explained": PHOTO.tubsPedestals,
  "vitamin-and-mineral-supplements-what-to-know": PHOTO.bottlesStone,
  "vitamins-and-minerals-functions-food-sources": PHOTO.marbleCitrus,
  "vitamins-vs-supplements-difference": PHOTO.bottlesStone,
  "vitamins-and-supplements-for-men": PHOTO.gymBottles,
  "natural-supplements-list": PHOTO.pillsSpill,
  "how-to-choose-an-online-vitamin-store": PHOTO.multiBottles,
};

export function getGuideImage(slug: string): GuideImage | undefined {
  return GUIDE_IMAGES[slug];
}
