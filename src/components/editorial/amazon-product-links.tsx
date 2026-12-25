import { ExternalLink } from "lucide-react";
import { PRICES_AS_OF, getLinkedProducts } from "@/lib/editorial/guide-products";

/** Compact list of direct Amazon product links, for spots too small for full product cards. */
export function AmazonProductLinks({
  asins,
  heading,
  className = "",
}: {
  asins: readonly string[];
  heading: string;
  className?: string;
}) {
  const products = getLinkedProducts(asins);
  if (products.length === 0) return null;

  return (
    <div className={className}>
      <p className="text-xs font-semibold text-neutral-700">{heading}</p>
      <ul className="mt-2 space-y-2">
        {products.map((p) => (
          <li key={p.id}>
            <a
              href={p.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface p-2.5 transition-colors hover:border-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
            >
              <img
                src={p.image}
                alt=""
                loading="lazy"
                className="size-11 shrink-0 object-contain"
              />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-xs leading-snug font-semibold text-neutral-900">
                  {p.title}
                </span>
                <span className="mt-0.5 block text-xs text-neutral-600 num">
                  {p.price !== null && `$${p.price.toFixed(2)} · `}View on Amazon
                </span>
              </span>
              <ExternalLink className="size-3.5 shrink-0 text-primary-700" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-neutral-500">
        Paid links. Prices as of {PRICES_AS_OF}; they can change.
      </p>
    </div>
  );
}
