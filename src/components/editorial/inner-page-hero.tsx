import type { ReactNode } from "react";

export interface InnerHeroBackground {
  src: string;
  alt: string;
  /** Short line on the glass caption card in the lower right. */
  caption?: string;
  /** CSS object-position for the cover crop, e.g. "center 30%". */
  position?: string;
}

interface InnerPageHeroProps {
  eyebrow: string;
  /** Headline. Wrap the accent phrase in <em> to render it in the light brand accent. */
  title: ReactNode;
  lead?: ReactNode;
  /** Optional controls rendered under the lead (for example, category filters). */
  children?: ReactNode;
  /** Full-screen cover photo behind the hero copy. */
  background: InnerHeroBackground;
}

/**
 * Shared full-screen hero for editorial inner pages. The photo covers the
 * whole hero area, with a dark gradient so the white copy stays readable.
 */
export function InnerPageHero({ eyebrow, title, lead, children, background }: InnerPageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-97px)] items-center overflow-hidden bg-[#0b1a13] text-white">
      <img
        src={background.src}
        alt={background.alt}
        className="absolute inset-0 -z-10 size-full object-cover"
        style={{ objectPosition: background.position ?? "center" }}
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1a13]/85 via-[#0b1a13]/50 to-[#0b1a13]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#0b1a13]/75 to-transparent"
        aria-hidden="true"
      />

      <div className="editorial-container relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-brand-200" />
            {eyebrow}
          </div>

          <h1 className="mt-5 font-serif text-[length:var(--text-fluid-h1)] leading-[1.06] font-bold tracking-[-0.025em] text-white [&_em]:font-semibold [&_em]:text-brand-200 [&_em]:italic">
            {title}
          </h1>

          {lead && <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{lead}</p>}

          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>

      {background.caption && (
        <div className="glass-panel absolute right-4 bottom-4 max-w-xs rounded-2xl border border-white/60 px-4 py-3 text-xs font-semibold text-neutral-900 shadow-lg sm:right-8 sm:bottom-8">
          {background.caption}
        </div>
      )}
    </section>
  );
}
