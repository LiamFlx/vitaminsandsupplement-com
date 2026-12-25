import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { PageHero } from "@/components/editorial/page-hero";
import { BestSellerExplorer } from "@/components/editorial/best-seller-explorer";
import { SOLGAR_BEST_SELLERS } from "@/lib/editorial/best-sellers";
import { PRICES_AS_OF } from "@/lib/editorial/guide-products";
import { AMAZON_SNAPSHOT } from "@/lib/editorial/amazon-snapshot.generated";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/solgar-best-sellers")({
  head: () =>
    seoHead({
      title: "Solgar Best Sellers: Prices, Ratings & Label Checks",
      description:
        "Solgar\u2019s best-selling supplements on Amazon, including magnesium, vitamin D3, omega-3, multivitamins and joint formulas, with USD prices, ratings and the label details to check.",
      path: "/solgar-best-sellers",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/solgar-best-sellers",
          name: "Solgar Best Sellers: Prices, Ratings & Label Checks",
          description:
            "Solgar\u2019s best-selling supplements on Amazon, including magnesium, vitamin D3, omega-3, multivitamins and joint formulas, with USD prices, ratings and the label details to check.",
          type: "CollectionPage",
        }),
        breadcrumbLd("/solgar-best-sellers", [["Solgar best sellers", "/solgar-best-sellers"]]),
      ],
    }),
  component: SolgarBestSellersPage,
});

function SolgarBestSellersPage() {
  const prices = SOLGAR_BEST_SELLERS.flatMap((p) => {
    const price = p.asin ? AMAZON_SNAPSHOT[p.asin]?.price : null;
    return typeof price === "number" ? [price] : [];
  });
  const lowest = prices.length ? `$${Math.min(...prices).toFixed(2)}` : "–";
  const topRating = Math.max(...SOLGAR_BEST_SELLERS.map((p) => p.rating)).toFixed(1);

  const topPicks = [...SOLGAR_BEST_SELLERS]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 3)
    .map((p) => ({
      brand: p.brand,
      title: p.title,
      rating: p.rating,
      price: p.asin ? AMAZON_SNAPSHOT[p.asin]?.price : null,
    }));

  return (
    <SiteShell>
      <PageHero
        eyebrow="Brand Spotlight"
        headline={
          <>
            Solgar best sellers, <em>read the label first.</em>
          </>
        }
        lead="The most-bought Solgar formulas on Amazon right now, with ratings and monthly purchase volume. Check the form, elemental dose and Supplement Facts on each bottle before ordering."
        stats={[
          { value: String(SOLGAR_BEST_SELLERS.length), label: "Solgar products" },
          { value: lowest, label: "Lowest price" },
          { value: `${topRating}★`, label: "Highest rating" },
        ]}
        primaryHref="#products"
        primaryLabel="Browse Solgar best sellers"
        cardTitle="Amazon prices · USD"
        cardSubtitle={`As of ${PRICES_AS_OF} · Confirm the current price on Amazon`}
        topPicks={topPicks}
      />

      <BestSellerExplorer products={SOLGAR_BEST_SELLERS} sourceLabel="Solgar favorites on Amazon" />

    </SiteShell>
  );
}
