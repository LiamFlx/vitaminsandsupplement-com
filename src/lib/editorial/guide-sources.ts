export interface GuideSource {
  label: string;
  publisher: string;
  url: string;
}

const NIH_ODS_MAGNESIUM: GuideSource = {
  label: "Magnesium Fact Sheet for Health Professionals",
  publisher: "NIH Office of Dietary Supplements",
  url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
};

const NIH_ODS_VITAMIN_D: GuideSource = {
  label: "Vitamin D Fact Sheet for Health Professionals",
  publisher: "NIH Office of Dietary Supplements",
  url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
};

const NIH_ODS_MVMS: GuideSource = {
  label: "Multivitamin/mineral Supplements Fact Sheet",
  publisher: "NIH Office of Dietary Supplements",
  url: "https://ods.od.nih.gov/factsheets/MVMS-HealthProfessional/",
};

const FDA_SUPPLEMENT_LABELING: GuideSource = {
  label: "Dietary Supplement Labeling Guide (21 CFR 101.36)",
  publisher: "U.S. Food & Drug Administration",
  url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide",
};

const FDA_NUTRITION_FACTS: GuideSource = {
  label: "How to Understand and Use the Nutrition Facts Label",
  publisher: "U.S. Food & Drug Administration",
  url: "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label",
};

const ECFR_101_36: GuideSource = {
  label: "21 CFR 101.36 — Nutrition Labeling of Dietary Supplements",
  publisher: "eCFR (Code of Federal Regulations)",
  url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-C/section-101.36",
};

/**
 * Primary regulatory, pharmacopeial, and clinical reference links for all 31 guides.
 * Displayed on guide detail pages to support E-E-A-T and reader verification.
 */
export const GUIDE_SOURCES: Record<string, GuideSource[]> = {
  "magnesium-forms": [NIH_ODS_MAGNESIUM, FDA_SUPPLEMENT_LABELING],
  "glycinate-vs-citrate-vs-threonate": [
    NIH_ODS_MAGNESIUM,
    {
      label: "Bioavailability of Magnesium Salts in Humans",
      publisher: "PubMed / National Library of Medicine",
      url: "https://pubmed.ncbi.nlm.nih.gov/11794633/",
    },
  ],
  "types-of-magnesium-benefits-absorption-best-forms": [NIH_ODS_MAGNESIUM, FDA_SUPPLEMENT_LABELING],
  "top-essential-minerals-human-health-magnesium-calcium-iron": [
    NIH_ODS_MAGNESIUM,
    {
      label: "Calcium Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/",
    },
    {
      label: "Iron Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
    },
  ],
  "vitamin-d3": [
    NIH_ODS_VITAMIN_D,
    {
      label: "Changes to the Nutrition and Supplement Facts Labels (Vitamin D units)",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/nutrition-facts-label/changes-nutrition-facts-label",
    },
  ],
  "vitamin-d3-with-k2": [
    NIH_ODS_VITAMIN_D,
    {
      label: "Vitamin K Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/",
    },
  ],
  "omega-3-labels": [
    {
      label: "Omega-3 Fatty Acids Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/",
    },
    {
      label: "IFOS (International Fish Oil Standards) Testing Criteria",
      publisher: "Nutrasource / IFOS",
      url: "https://certifications.nutrasource.ca/about/how-certifications-work/ifos",
    },
  ],
  "multivitamins-women-over-40": [
    NIH_ODS_MVMS,
    {
      label: "Iron Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
    },
  ],
  "creatine-monohydrate-guide-2026": [
    {
      label: "Dietary Supplements for Exercise and Athletic Performance",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",
    },
    {
      label: "NSF Certified for Sport",
      publisher: "NSF International",
      url: "https://www.nsf.org/consumer-resources/articles/supplement-vitamin-certification",
    },
  ],
  "how-to-choose-a-multivitamin-2026": [NIH_ODS_MVMS, FDA_SUPPLEMENT_LABELING],
  "what-vitamin-supplements-should-i-take-every-day": [
    NIH_ODS_MVMS,
    {
      label: "Dietary Guidelines for Americans",
      publisher: "USDA / HHS",
      url: "https://www.dietaryguidelines.gov/",
    },
  ],
  "top-5-vitamin-supplements-to-take": [NIH_ODS_VITAMIN_D, NIH_ODS_MVMS],
  "what-are-all-13-essential-vitamins": [
    {
      label: "Vitamins: MedlinePlus Medical Encyclopedia",
      publisher: "U.S. National Library of Medicine",
      url: "https://medlineplus.gov/vitamins.html",
    },
    FDA_NUTRITION_FACTS,
  ],
  "top-10-supplements-to-take": [
    NIH_ODS_MVMS,
    {
      label: "Dietary Supplements: What You Need to Know",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/WYNTK-Consumer/",
    },
  ],
  "vitamins-and-supplements-for-men": [NIH_ODS_MVMS, NIH_ODS_MAGNESIUM],
  "how-to-read-supplement-facts": [
    {
      label: "Dietary Supplement Labeling Guide: Chapter IV (Supplement Facts)",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-iv-nutrition-labeling",
    },
    ECFR_101_36,
  ],
  "third-party-testing": [
    {
      label: "USP Verified Mark for Dietary Supplements",
      publisher: "U.S. Pharmacopeia (USP)",
      url: "https://www.usp.org/verification-services/verified-mark",
    },
    {
      label: "NSF Certified for Sport & Dietary Supplement Standards",
      publisher: "NSF International",
      url: "https://www.nsf.org/consumer-resources/articles/supplement-vitamin-certification",
    },
  ],
  "how-to-understand-the-nutrition-facts-label": [FDA_NUTRITION_FACTS],
  "what-percent-dv-is-high": [
    FDA_NUTRITION_FACTS,
    {
      label: "Daily Value on the Nutrition and Supplement Facts Labels",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels",
    },
  ],
  "how-to-read-nutrition-labels-for-vitamins": [FDA_SUPPLEMENT_LABELING, ECFR_101_36],
  "why-is-there-a-cross-on-supplement-facts": [ECFR_101_36, FDA_SUPPLEMENT_LABELING],
  "supplement-facts-tablet-uses": [FDA_SUPPLEMENT_LABELING, ECFR_101_36],
  "supplement-facts-capsule": [FDA_SUPPLEMENT_LABELING, ECFR_101_36],
  "how-to-read-food-labels-healthy-eating": [FDA_NUTRITION_FACTS],
  "fda-supplement-facts-examples": [FDA_SUPPLEMENT_LABELING, ECFR_101_36],
  "10-different-food-labels-explained": [
    FDA_NUTRITION_FACTS,
    {
      label: "Food Labeling & Nutrition",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/food-labeling-nutrition",
    },
  ],
  "vitamin-and-mineral-supplements-what-to-know": [
    {
      label: "Dietary Supplements: What You Need to Know",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/WYNTK-Consumer/",
    },
    FDA_SUPPLEMENT_LABELING,
  ],
  "vitamins-and-minerals-functions-food-sources": [
    {
      label: "Vitamins and Minerals: MedlinePlus",
      publisher: "U.S. National Library of Medicine",
      url: "https://medlineplus.gov/definitions/vitamins.html",
    },
    NIH_ODS_MVMS,
  ],
  "vitamins-vs-supplements-difference": [
    {
      label: "Dietary Supplement Health and Education Act (DSHEA)",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/about/dshea_wording.aspx",
    },
    FDA_SUPPLEMENT_LABELING,
  ],
  "natural-supplements-list": [
    {
      label: "Herbs at a Glance",
      publisher: "National Center for Complementary and Integrative Health (NCCIH)",
      url: "https://www.nccih.nih.gov/health/herbsataglance",
    },
    FDA_SUPPLEMENT_LABELING,
  ],
  "how-to-choose-an-online-vitamin-store": [
    {
      label: "Buying Dietary Supplements Online",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/consumers/consumer-updates/how-buy-dietary-supplements-safely",
    },
  ],
};

/**
 * Per-guide ISO last-reviewed dates for sitemap <lastmod> and Article dateModified.
 */
export const GUIDE_REVIEWED_ON: Record<string, string> = {
  "magnesium-forms": "2026-12-20",
  "glycinate-vs-citrate-vs-threonate": "2026-12-20",
  "types-of-magnesium-benefits-absorption-best-forms": "2026-12-14",
  "top-essential-minerals-human-health-magnesium-calcium-iron": "2026-12-11",
  "vitamin-d3": "2026-12-18",
  "vitamin-d3-with-k2": "2026-12-18",
  "omega-3-labels": "2026-12-16",
  "multivitamins-women-over-40": "2026-12-15",
  "creatine-monohydrate-guide-2026": "2026-12-12",
  "how-to-choose-a-multivitamin-2026": "2026-12-10",
  "what-vitamin-supplements-should-i-take-every-day": "2026-12-09",
  "top-5-vitamin-supplements-to-take": "2026-12-08",
  "what-are-all-13-essential-vitamins": "2026-12-07",
  "top-10-supplements-to-take": "2026-12-06",
  "vitamins-and-supplements-for-men": "2026-12-05",
  "how-to-read-supplement-facts": "2026-12-19",
  "third-party-testing": "2026-12-19",
  "how-to-understand-the-nutrition-facts-label": "2026-12-04",
  "what-percent-dv-is-high": "2026-12-03",
  "how-to-read-nutrition-labels-for-vitamins": "2026-12-02",
  "why-is-there-a-cross-on-supplement-facts": "2026-12-01",
  "supplement-facts-tablet-uses": "2026-11-28",
  "supplement-facts-capsule": "2026-11-27",
  "how-to-read-food-labels-healthy-eating": "2026-11-26",
  "fda-supplement-facts-examples": "2026-11-25",
  "10-different-food-labels-explained": "2026-11-24",
  "vitamin-and-mineral-supplements-what-to-know": "2026-11-23",
  "vitamins-and-minerals-functions-food-sources": "2026-11-22",
  "vitamins-vs-supplements-difference": "2026-11-21",
  "natural-supplements-list": "2026-11-20",
  "how-to-choose-an-online-vitamin-store": "2026-11-19",
};
