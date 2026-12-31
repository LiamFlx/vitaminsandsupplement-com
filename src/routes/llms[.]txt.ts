import { createFileRoute } from "@tanstack/react-router";
import { GUIDES } from "@/lib/editorial/guides";
import { CATEGORIES } from "@/lib/editorial/patterns";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { GUIDE_AUTHOR, GUIDE_EDITOR } from "@/lib/editorial/team";

/**
 * /llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants
 * and answer engines, generated from the same guide data the pages render.
 */
function buildLlmsTxt(): string {
  const sections = CATEGORIES.map((cat) => {
    const guides = GUIDES.filter((g) => g.category === cat.id);
    if (guides.length === 0) return "";
    const lines = guides.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.summary}`);
    return `## ${cat.name}\n\n${cat.description}\n\n${lines.join("\n")}\n`;
  }).filter(Boolean);

  return `# ${SITE_NAME}

> Independent, label-first guides to vitamins and supplements: chemical forms, elemental doses, Supplement Facts panels and third-party testing. No sponsored posts or paid rankings. Educational information, not medical advice.

Guides are written by ${GUIDE_AUTHOR.name} (${GUIDE_AUTHOR.role}) and edited by ${GUIDE_EDITOR.name} (${GUIDE_EDITOR.role}). Last editorial review: ${SITE_CONFIG.reviewedOn}. Some product links are Amazon affiliate links.

Key facts the guides use:
- Compare minerals by elemental dose, not compound weight (magnesium glycinate is about 14% elemental magnesium; oxide about 60% but poorly absorbed).
- Vitamin D: 1 mcg = 40 IU, so 1,000 IU = 25 mcg.
- Fish oil: the real omega-3 dose is EPA + DHA per serving, not "total fish oil".
- Independent seals (USP Verified, NSF Certified, Informed Choice) test finished products; "GMP certified" is a manufacturing minimum.

${sections.join("\n")}
## Reference pages

- [Supplement label math calculators](${SITE_URL}/tools): elemental mineral yield, IU-to-mcg converter, and fish oil EPA + DHA purity.
- [Form and label comparisons](${SITE_URL}/comparisons): magnesium forms, vitamin D3 vs. D3 + K2, and omega-3 oil forms side by side.
- [Review methodology](${SITE_URL}/methodology): the four checks every guide and product pick uses.
- [All guides](${SITE_URL}/guides)
- [Editorial team](${SITE_URL}/team)
- [Affiliate disclosure](${SITE_URL}/affiliate-disclosure)
- [Medical disclaimer](${SITE_URL}/medical-disclaimer)
`;
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
