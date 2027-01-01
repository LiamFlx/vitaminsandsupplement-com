import { createFileRoute } from "@tanstack/react-router";
import { GUIDE_INDEX } from "@/lib/editorial/guide-index";
import { GUIDE_REVIEWED_ON } from "@/lib/editorial/guide-sources";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGuideImage } from "@/lib/editorial/guide-images";

const ORIGIN = "https://vitaminsandsupplement.com";
/** Date of the last editorial pass over the site; used for every <lastmod>. */
const LASTMOD = SITE_CONFIG.reviewedOn;

const STATIC_PAGES: Array<{ path: string; priority: string }> = [
  { path: "/", priority: "1.0" },
  { path: "/guides", priority: "0.9" },
  { path: "/categories", priority: "0.8" },
  { path: "/comparisons", priority: "0.8" },
  { path: "/tools", priority: "0.8" },
  { path: "/methodology", priority: "0.8" },
  { path: "/iherb-best-sellers", priority: "0.7" },
  { path: "/solgar-best-sellers", priority: "0.7" },
  { path: "/about", priority: "0.6" },
  { path: "/team", priority: "0.6" },
  { path: "/affiliate-disclosure", priority: "0.4" },
  { path: "/medical-disclaimer", priority: "0.4" },
  { path: "/privacy", priority: "0.3" },
  { path: "/terms", priority: "0.3" },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemapXml(): string {
  const entries: Array<{ loc: string; priority: string; lastmod: string; image?: { src: string; alt: string } }> = [
    ...STATIC_PAGES.map(({ path, priority }) => ({ loc: `${ORIGIN}${path}`, priority, lastmod: LASTMOD })),
    ...GUIDE_INDEX.map((guide) => ({
      loc: `${ORIGIN}/guides/${guide.slug}`,
      priority: guide.featured ? "0.8" : "0.7",
      lastmod: GUIDE_REVIEWED_ON[guide.slug] ?? LASTMOD,
      image: getGuideImage(guide.slug),
    })),
  ];

  const urls = entries
    .map(({ loc, priority, lastmod, image }) => {
      // Image sitemap entry: lets Google Images index each guide's hero photo.
      const imageXml = image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(`${ORIGIN}${image.src}`)}</image:loc>\n    </image:image>`
        : "";
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>${imageXml}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemapXml(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
