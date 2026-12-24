import type { ReactNode } from "react";

export interface InnerHeroBackground {
  src: string;
  alt: string;
  /** Short line on the glass caption card in the lower right (shown when there is no aside). */
  caption?: string;
  /** CSS object-position for the cover crop, e.g. "center 30%". */
  position?: string;
}

interface InnerPageHeroProps {
  eyebrow: string;
  /** Headline. Wrap the accent phrase in <em> to render it in the accent color. */
  title: ReactNode;
  lead?: ReactNode;
  /** Optional content under the lead: buttons, filters, metadata. */
  children?: ReactNode;
  /** Full-screen cover photo. Omit it for the light, text-only hero. */
  background?: InnerHeroBackground;
  /** Panel beside the copy on large screens. */
  aside?: ReactNode;
  /** Show the aside on phones and tablets too, stacked under the copy. */
  asideOnMobile?: boolean;
  /** Width of the copy column, for example "max-w-3xl" on legal text. */
  maxWidth?: string;
  /** Tighter vertical padding for article heroes. */
  compact?: boolean;
}

/**
 * The one hero used on every inner page. With a `background` it is a full-screen
 * photo cover; without one it is a light, text-only band. Both share the same
 * eyebrow, headline scale, accent phrase and spacing.
 */
export function InnerPageHero({
  eyebrow,
  title,
  lead,
  children,
  background,
  aside,
  asideOnMobile = false,
  maxWidth,
  compact = false,
}: InnerPageHeroProps) {
  const photo = Boolean(background);

  const tone = photo
    ? {
        section:
          "relative isolate flex min-h-[420px] items-center overflow-hidden bg-forest text-white sm:min-h-[480px]",
        pill: "border-white/25 bg-white/10 text-white backdrop-blur-sm",
        dot: "bg-brand-200",
        title: "text-white [&_em]:text-brand-200",
        lead: "text-white/85",
        padding: "py-14 sm:py-16 lg:py-20",
      }
    : {
        section:
          "ambient-mesh relative overflow-hidden border-b border-neutral-200/80 bg-bg text-neutral-900",
        pill: "border-brand-200/80 bg-brand-50/90 text-brand-800",
        dot: "bg-brand-600",
        title: "text-neutral-900 [&_em]:text-brand-600",
        lead: "text-neutral-600",
        padding: compact ? "py-10 sm:py-12 lg:py-14" : "py-12 sm:py-16 lg:py-20",
      };

  const grid = aside ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12" : "";
  const asideClass = asideOnMobile ? "min-w-0 lg:col-span-5" : "hidden min-w-0 lg:col-span-5 lg:block";

  return (
    <section className={tone.section}>
      {background && (
        <>
          <img
            src={background.src}
            alt={background.alt}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover"
            style={{ objectPosition: background.position ?? "center" }}
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/85 via-forest/50 to-forest/10"
            aria-hidden="true"
          />
          {/* Below lg the copy spans the full width, over the photo's light side: even it out */}
          <div className="absolute inset-0 -z-10 bg-forest/45 lg:hidden" aria-hidden="true" />
          <div
            className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest/75 to-transparent"
            aria-hidden="true"
          />
        </>
      )}
      {!photo && (
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-[460px] rounded-full bg-brand-100/50 blur-3xl"
          aria-hidden="true"
        />
      )}

      <div className={`editorial-container relative w-full ${tone.padding} ${maxWidth ?? ""}`}>
        <div className={grid}>
          <div className={aside ? "min-w-0 lg:col-span-7" : "max-w-2xl"}>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide ${tone.pill}`}
            >
              <span className={`size-1.5 rounded-full ${tone.dot}`} />
              {eyebrow}
            </div>

            <h1
              className={`mt-5 font-serif text-[length:var(--text-fluid-h1)] leading-[1.08] font-bold tracking-[-0.025em] [&_em]:font-semibold [&_em]:italic ${tone.title}`}
            >
              {title}
            </h1>

            {lead && <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${tone.lead}`}>{lead}</p>}

            {children && <div className="mt-7">{children}</div>}
          </div>

          {aside && <div className={asideClass}>{aside}</div>}
        </div>
      </div>

      {background?.caption && !aside && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-8">
          <div className="editorial-container flex justify-end">
            <div className="glass-panel max-w-xs rounded-2xl border border-white/60 px-4 py-3 text-xs font-semibold text-neutral-900 shadow-[var(--shadow-md)]">
              {background.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
