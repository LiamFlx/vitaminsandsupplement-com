import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/editorial/site-shell";
import { PageHero } from "@/components/editorial/page-hero";
import { BestSellerExplorer } from "@/components/editorial/best-seller-explorer";
import { IHERB_BEST_SELLERS } from "@/lib/editorial/best-sellers";
import { AMAZON_SNAPSHOT, AMAZON_SYNCED_AT } from "@/lib/editorial/amazon-snapshot.generated";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/iherb-best-sellers")({
  head: () => ({
    meta: [
      { title: `iHerb Best Sellers — ${SITE_CONFIG.name}` },
      {
        name: "description",
        content:
          "The most-bought supplements from brands popular on iHerb, such as NOW, Carlson and Doctor’s Best: magnesium, omega-3, vitamin D3, probiotics and fiber. Live USD prices from Amazon, with the label details to check first.",
      },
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

  return (
    <SiteShell>
      <PageHero
        eyebrow="Best Seller Spotlight"
        headline={
          <>
            iHerb-style best sellers, <em>read the label first.</em>
          </>
        }
        lead="The most-bought supplements from brands popular on iHerb, such as NOW, Carlson and Doctor’s Best, with live prices and monthly purchase volume. Check the form, elemental dose and Supplement Facts on each bottle before ordering."
        stats={[
          { value: String(IHERB_BEST_SELLERS.length), label: "Products" },
          { value: "40K+", label: "Top monthly buyers" },
          { value: lowest, label: "Lowest price" },
        ]}
        primaryHref="#products"
        primaryLabel="Browse the best sellers"
        cardTitle="Live Amazon prices · USD"
        cardSubtitle="Synced from Amazon · Associates links · Label-first"
      />

      <BestSellerExplorer
        products={IHERB_BEST_SELLERS}
        showBrandFilter
        sourceLabel="iHerb favorites on Amazon"
      />

      <section className="border-t border-neutral-200 bg-white py-10">
        <div className="editorial-container">
          <div className="rounded-2xl border border-l-4 border-neutral-200 border-l-amber-500 bg-amber-50/50 p-5 text-sm leading-relaxed text-neutral-700 sm:p-6">
            <strong className="text-neutral-900">Transparency note:</strong> Order reflects Amazon’s
            “bought in past month” volume and review counts, not paid placement. Prices are USD from
            Amazon.com, synced {AMAZON_SYNCED_AT}, and change often. Product links go directly to each
            Amazon listing through our Associates tag; where a listing is not a single verified
            product, the link opens an Amazon search instead. Verify Supplement Facts and third-party
            seals before ordering. Educational information only, not medical advice.
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
