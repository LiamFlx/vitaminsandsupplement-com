export interface GuideSource {
  label: string;
  publisher: string;
  url: string;
}

/**
 * Primary regulatory, pharmacopeial, and clinical reference links per guide.
 * Displayed on guide detail pages to support E-E-A-T and reader verification.
 */
export const GUIDE_SOURCES: Record<string, GuideSource[]> = {
  "magnesium-forms": [
    {
      label: "Magnesium Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    },
    {
      label: "Dietary Supplement Labeling Guide (21 CFR 101.36)",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide",
    },
  ],
  "glycinate-vs-citrate-vs-threonate": [
    {
      label: "Magnesium Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    },
    {
      label: "Bioavailability of Magnesium Salts in Humans",
      publisher: "PubMed / National Library of Medicine",
      url: "https://pubmed.ncbi.nlm.nih.gov/11794633/",
    },
  ],
  "vitamin-d3": [
    {
      label: "Vitamin D Fact Sheet for Health Professionals (IU to mcg conversions)",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
    },
    {
      label: "Changes to the Nutrition and Supplement Facts Labels (Vitamin D units)",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/nutrition-facts-label/changes-nutrition-facts-label",
    },
  ],
  "vitamin-d3-with-k2": [
    {
      label: "Vitamin D Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
    },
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
    {
      label: "Multivitamin/mineral Supplements Fact Sheet",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/MVMS-HealthProfessional/",
    },
    {
      label: "Iron Fact Sheet for Health Professionals",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
    },
  ],
  "how-to-read-supplement-facts": [
    {
      label: "Dietary Supplement Labeling Guide: Chapter IV (Supplement Facts)",
      publisher: "U.S. Food & Drug Administration",
      url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-iv-nutrition-labeling",
    },
    {
      label: "21 CFR 101.36 — Nutrition Labeling of Dietary Supplements",
      publisher: "eCFR (Code of Federal Regulations)",
      url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-C/section-101.36",
    },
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
  "creatine-monohydrate-guide-2026": [
    {
      label: "Dietary Supplements for Exercise and Athletic Performance",
      publisher: "NIH Office of Dietary Supplements",
      url: "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",
    },
  ],
};

/**
 * Per-guide ISO last-reviewed dates for sitemap <lastmod> and Article dateModified.
 * Falls back to SITE_CONFIG.reviewedOn when a guide has not been separately stamped.
 */
export const GUIDE_REVIEWED_ON: Record<string, string> = {
  "magnesium-forms": "2026-12-20",
  "glycinate-vs-citrate-vs-threonate": "2026-12-20",
  "vitamin-d3": "2026-12-18",
  "vitamin-d3-with-k2": "2026-12-18",
  "omega-3-labels": "2026-12-16",
  "multivitamins-women-over-40": "2026-12-15",
  "how-to-read-supplement-facts": "2026-12-19",
  "third-party-testing": "2026-12-19",
  "creatine-monohydrate-guide-2026": "2026-12-12",
};
