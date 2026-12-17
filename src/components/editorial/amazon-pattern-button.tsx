import { ExternalLink } from "lucide-react";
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
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

  const variantStyles =
    variant === "primary"
      ? "bg-primary-600 text-white shadow-sm hover:bg-primary-700"
      : "border border-neutral-300 bg-surface text-neutral-800 hover:border-primary-400 hover:bg-primary-50/60 hover:text-primary-800";

  return (
    <div className={`inline-flex flex-col items-start gap-1 ${className}`}>
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className={`${baseStyles} ${variantStyles}`}
      >
        <span>{label}</span>
        <ExternalLink className="size-3.5 shrink-0 opacity-85" aria-hidden="true" />
      </a>
      <span className="text-[11px] text-neutral-500">
        Paid Amazon search link · No brand sponsorships
      </span>
    </div>
  );
}
