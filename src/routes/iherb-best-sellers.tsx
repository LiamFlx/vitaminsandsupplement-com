import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { PageHero } from "@/components/editorial/page-hero";
import { BestSellerExplorer } from "@/components/editorial/best-seller-explorer";
import { IHERB_BEST_SELLERS } from "@/lib/editorial/best-sellers";
import { PRICES_AS_OF } from "@/lib/editorial/guide-products";
import { AMAZON_SNAPSHOT } from "@/lib/editorial/amazon-snapshot.generated";
import {
  breadcrumbLd,
  organizationLd,
  seoHead,
  webPageLd,
  websiteLd,
} from "@/lib/seo";

export const Route = createFileRoute("/iherb-best-sellers")({
  head: () =>
    seoHead({
      title: "iHerb Best Sellers on Amazon: Prices & Label Checks",
      description:
        "The most-bought supplements from brands popular on iHerb, like NOW, Carlson and Doctor\u2019s Best: magnesium, omega-3, D3 and probiotics, with USD prices and label checks.",
      path: "/iherb-best-sellers",
      jsonLd: [
        organizationLd(),
        websiteLd(),
        webPageLd({
          path: "/iherb-best-sellers",
          name: "iHerb Best Sellers on Amazon: Prices & Label Checks",
          description:
            "The most-bought supplements from brands popular on iHerb, like NOW, Carlson and Doctor\u2019s Best: magnesium, omega-3, D3 and probiotics, with USD prices and label checks.",
          type: "CollectionPage",
        }),
        breadcrumbLd("/iherb-best-sellers", [["iHerb best sellers", "/iherb-best-sellers"]]),
      ],
    }),
  component: IHerbBestSellersPage,
});

function IHerbBestSellersPage() {
  const prices = IHERB_BEST_SELLERS.flatMap((p) => {
    const price = p.asin ? AMAZON_SNAPSHOT[p.asin]?.price : null;
    return typeof price === "number" ? [price] : [];
  });
  const lowest = prices.length ? `$${Math.min(...prices).toFixed(2)}` : "–";

  const topPicks = [...IHERB_BEST_SELLERS]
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
        eyebrow="Best Seller Spotlight"
        headline={
          <>
            iHerb-style best sellers, <em>read the label first.</em>
          </>
        }
        lead="The most-bought supplements from brands popular on iHerb, such as NOW, Carlson and Doctor’s Best, with dated Amazon prices and monthly purchase volume. Check the form, elemental dose and Supplement Facts on each bottle before ordering."
        stats={[
          { value: String(IHERB_BEST_SELLERS.length), label: "Products" },
          { value: "40K+", label: "Top monthly buyers" },
          { value: lowest, label: "Lowest price" },
        ]}
        primaryHref="#products"
        primaryLabel="Browse the best sellers"
        cardTitle="Amazon prices · USD"
        cardSubtitle={`As of ${PRICES_AS_OF} · Confirm the current price on Amazon`}
        topPicks={topPicks}
      />

      <BestSellerExplorer
        products={IHERB_BEST_SELLERS}
        showBrandFilter
        sourceLabel="iHerb favorites on Amazon"
      />

    </SiteShell>
  );
}
