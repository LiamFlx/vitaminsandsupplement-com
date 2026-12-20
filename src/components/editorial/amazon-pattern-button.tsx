import { ExternalLink, ShoppingBag } from "lucide-react";
import { buildAmazonSearchUrl } from "@/lib/site-config";

interface AmazonPatternButtonProps {
  searchQuery: string;
  label: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function AmazonPatternButton({
  searchQuery,
  label,
  variant = "primary",
  className = "",
}: AmazonPatternButtonProps) {
  const url = buildAmazonSearchUrl(searchQuery);

  const baseStyles =
    "inline-flex w-full items-center justify-center gap-2 min-h-12 rounded-lg px-4 py-3 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:w-auto";

  const variantStyles =
    variant === "primary"
      ? "bg-primary-700 text-white shadow-xs hover:bg-primary-800"
      : "border border-primary-600 bg-surface text-primary-700 hover:bg-primary-50";

  return (
    <div className={`inline-flex flex-col items-start gap-1 ${className}`}>
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className={`${baseStyles} ${variantStyles}`}
      >
        <ShoppingBag className="size-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <ExternalLink className="size-3.5 shrink-0 opacity-80" aria-hidden="true" />
      </a>
      <span className="text-[11px] text-neutral-500">
        Amazon search link · No brand sponsorships
      </span>
    </div>
  );
}
