import { MagneticAnchor } from "@/components/editorial/magnetic-anchor";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Atom, FlaskConical, Leaf, ShieldCheck } from "lucide-react";

/*
 * Hero built on the approved 1280x720 mockup. Every box and font size is
 * defined in mockup pixels and scaled with the canvas (container query units),
 * so the composition stays identical at any width from xl upward.
 */

const W = 1280;
/** The site header sits above the hero and covers the mockup's top 97px. */
const HEADER_H = 97;
const H = 720 - HEADER_H;

/** Position a box in mockup pixels (y measured from the top of the mockup), as percentages of the canvas. */
function at(x: number, y: number, w: number, h: number): React.CSSProperties {
  return {
    left: `${(x / W) * 100}%`,
    top: `${((y - HEADER_H) / H) * 100}%`,
    width: `${(w / W) * 100}%`,
    height: `${(h / H) * 100}%`,
  };
}

/** A length in mockup pixels, scaled to the canvas width. */
const cq = (px: number) => `${(px / W) * 100}cqw`;

const CARDS = [
  {
    title: "Chemical form",
    body: "Magnesium Bisglycinate\nHighly absorbable chelate.",
    Icon: Atom,
    pos: [604, 137, 203, 103],
  },
  {
    title: "True elemental dose",
    body: "200 mg elemental magnesium\nper serving, as stated on the label.",
    Icon: FlaskConical,
    pos: [1003, 160, 233, 102],
  },
  {
    title: "Third-party tested",
    body: "Independent labs verify what’s inside.\nNo conflicts. No shortcuts.",
    Icon: ShieldCheck,
    pos: [563, 380, 214, 103],
  },
] as const;

/** Eucalyptus sprigs drawn in mockup coordinates: [cx, cy, rotation, rx, ry, fill]. */
const LEAVES: Array<[number, number, number, number, number, string]> = [
  [1000, 60, -30, 26, 12, "#9db395"],
  [1040, 95, -20, 24, 11, "#8aa283"],
  [1095, 120, 15, 24, 11, "#a7bc9f"],
  [1150, 85, 35, 22, 10, "#8aa283"],
  [1200, 70, 20, 24, 11, "#9db395"],
  [1250, 110, -10, 26, 12, "#8aa283"],
  [1215, 150, 40, 22, 10, "#a7bc9f"],
  [1165, 180, -15, 24, 11, "#9db395"],
  [1120, 200, -35, 22, 10, "#8aa283"],
  [1260, 190, 25, 26, 12, "#9db395"],
  [1255, 300, 30, 24, 11, "#a7bc9f"],
  [1278, 380, -20, 22, 10, "#8aa283"],
  [1232, 430, 15, 24, 11, "#9db395"],
  [1262, 500, 40, 24, 12, "#8aa283"],
  [1240, 600, -30, 26, 12, "#a7bc9f"],
  [1195, 575, 10, 24, 11, "#9db395"],
  [560, 520, -25, 24, 11, "#8aa283"],
  [600, 555, 10, 26, 12, "#9db395"],
  [650, 575, -15, 24, 11, "#a7bc9f"],
  [700, 545, 30, 24, 11, "#8aa283"],
  [745, 520, -40, 22, 10, "#9db395"],
  [780, 490, -10, 20, 9, "#a7bc9f"],
  [700, 600, 20, 22, 10, "#8aa283"],
  [620, 600, -35, 22, 10, "#9db395"],
  [700, 320, 30, 22, 10, "#a7bc9f"],
  [745, 345, -20, 24, 11, "#8aa283"],
  [668, 360, -35, 22, 10, "#9db395"],
  [770, 300, -10, 20, 9, "#a7bc9f"],
];

function EucalyptusSprigs() {
  return (
    <svg
      viewBox={`0 ${HEADER_H} ${W} ${H}`}
      className="pointer-events-none absolute inset-0 size-full"
      aria-hidden="true"
    >
      <g fill="none" stroke="#7f9a79" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        <path d="M1300 20 Q1180 110 990 200" />
        <path d="M1290 230 Q1250 330 1262 470" />
        <path d="M540 520 Q640 560 800 490" />
        <path d="M660 300 Q720 340 790 300" />
      </g>
      {LEAVES.map(([cx, cy, rot, rx, ry, fill], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={fill}
          opacity="0.88"
          transform={`rotate(${rot} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}

function FactsPanel() {
  const line = "flex justify-between gap-2 border-b border-[#c9c9c4] py-[3px]";
  return (
    <div
      className="animate-drift absolute rounded-xl bg-white text-[#1d1d1b] shadow-[0_14px_34px_-16px_rgba(40,45,35,0.28)]"
      style={{ ...at(1024, 345, 216, 207), padding: cq(13) }}
    >
      <p className="font-bold tracking-[0.04em] uppercase" style={{ fontSize: cq(12.5) }}>
        Supplement Facts
      </p>
      <div className="mt-1 border-b-[3px] border-[#1d1d1b] pb-1 leading-snug" style={{ fontSize: cq(9) }}>
        <p>Serving Size: 1 Capsule</p>
        <p>Servings Per Container: 90</p>
      </div>
      <div className={`${line} mt-1 font-bold`} style={{ fontSize: cq(9) }}>
        <span>Amount Per Serving</span>
        <span>%DV</span>
      </div>
      <div className={`${line} whitespace-nowrap`} style={{ fontSize: cq(7.6) }}>
        <span>Magnesium (as Bisglycinate) 200 mg</span>
        <span className="font-semibold">48%</span>
      </div>
      <div className="mt-2 leading-snug text-[#3a3a38]" style={{ fontSize: cq(8.5) }}>
        <p className="font-semibold">Other Ingredients:</p>
        <p>Hypromellose (capsule), Rice Flour, Magnesium Stearate (plant-based).</p>
      </div>
      <p className="mt-2 leading-snug text-[#5a5a57]" style={{ fontSize: cq(7.5) }}>
        † Percent Daily Values (DV) are based on a 2,000 calorie diet.
      </p>
    </div>
  );
}

function InfoCard({
  title,
  body,
  Icon,
  pos,
}: {
  title: string;
  body: string;
  Icon: typeof Atom;
  pos: readonly [number, number, number, number];
}) {
  const [x, y, w, h] = pos;
  return (
    <div
      className="absolute flex items-center rounded-2xl bg-white shadow-[0_14px_34px_-16px_rgba(40,45,35,0.28)]"
      style={{ ...at(x, y, w, h), paddingLeft: cq(10), paddingRight: cq(6), gap: cq(10) }}
    >
      <span
        className="flex shrink-0 items-center justify-center rounded-full bg-[#d6dfcf] text-[#5b7659]"
        style={{ width: cq(50), height: cq(50) }}
      >
        <Icon style={{ width: cq(22), height: cq(22) }} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold tracking-[0.02em] text-[#1d2a21] uppercase" style={{ fontSize: cq(11.5) }}>
          {title}
        </p>
        <p className="mt-1 leading-snug text-[#4f5b52]" style={{ fontSize: cq(10.5) }}>
          {body.split("\n").map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#f6f4ee]">
      {/* Soft window light across the top right, as in the mockup */}
      <div
        className="pointer-events-none absolute -top-40 right-[-8%] h-[640px] w-[60%] rounded-full bg-white/70 blur-3xl"
        aria-hidden="true"
      />

      {/* Desktop: the mockup composition on a 16:9 canvas */}
      <div className="relative hidden xl:block">
        <div className="@container relative mx-auto w-full max-w-[1280px]" style={{ aspectRatio: `${W} / ${H}` }}>
          <EucalyptusSprigs />

          <span
            className="animate-fade-up absolute inline-flex items-center gap-2 rounded-full border border-[#d6d3c9] bg-white/80 font-semibold tracking-[0.12em] whitespace-nowrap text-[#2e4b38] uppercase shadow-sm backdrop-blur"
            style={{ ...at(48, 136, 288, 36), fontSize: cq(11.5), paddingLeft: cq(14), paddingRight: cq(14) }}
          >
            <span className="size-2 rounded-full bg-[#5b7659]" aria-hidden="true" />
            Independent label guidance
          </span>

          <h1
            className="animate-fade-up absolute font-serif font-normal whitespace-nowrap text-[#1d2a21]"
            style={{ ...at(48, 196, 600, 170), fontSize: cq(64), lineHeight: 1.25, letterSpacing: "-0.02em" }}
          >
            Know what’s inside
            <br />
            the bottle.
          </h1>

          <p
            className="animate-fade-up absolute text-[#2f3d33]"
            style={{ ...at(48, 377, 560, 80), fontSize: cq(19.5), lineHeight: 1.9, animationDelay: "120ms" }}
          >
            Clear label explanations. Independent quality seals.
            <br />
            No paid rankings.
          </p>

          <MagneticAnchor
            href="#facts-explorer"
            className="absolute inline-flex items-center justify-center gap-[0.55em] rounded-xl bg-[#2e4b38] font-medium text-white shadow-lg shadow-[#2e4b38]/20 hover:bg-[#223a2b]"
            style={{ ...at(48, 497, 201, 63), fontSize: cq(17) }}
          >
            Explore Labels
            <ArrowRight className="size-5" aria-hidden="true" />
          </MagneticAnchor>
          <Link
            to="/about"
            className="absolute inline-flex items-center justify-center gap-[0.55em] rounded-xl border border-[#d6d3c9] bg-white font-medium text-[#1d2a21] shadow-sm transition hover:bg-[#fbfaf7]"
            style={{ ...at(271, 497, 220, 63), fontSize: cq(17) }}
          >
            <ShieldCheck className="size-5 text-[#2e4b38]" aria-hidden="true" strokeWidth={1.6} />
            What We Stand For
          </Link>

          {/* Product photo: the white studio background multiplies into the cream hero */}
          <img
            src="/images/magnesium-bottle-cutout.jpg"
            alt="Magnesium bisglycinate 200 mg elemental supplement bottle"
            draggable={false}
            fetchPriority="high"
            className="animate-fade-up absolute mix-blend-multiply select-none"
            style={at(633, 128, 535, 535)}
          />

          {CARDS.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
          <FactsPanel />

          {/* Seal */}
          <div
            className="absolute flex flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#6b8564] to-[#4f6a4d] text-center text-[#f6f7f2] shadow-xl"
            style={at(986, 550, 146, 146)}
          >
            <span className="absolute rounded-full border border-white/35" style={{ inset: "6%" }} aria-hidden="true" />
            <Leaf style={{ width: cq(22), height: cq(22) }} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-serif leading-none tracking-[0.02em] uppercase" style={{ fontSize: cq(19), marginTop: cq(4) }}>
              Label First<sup style={{ fontSize: "0.5em" }}>+</sup>
            </span>
            <span className="tracking-[0.12em] uppercase" style={{ fontSize: cq(7.5), marginTop: cq(6) }}>
              Truth in every bottle
            </span>
          </div>
        </div>
      </div>

      {/* Tablet and phone: stacked on phones, copy and photo split from lg up */}
      <div className="editorial-container relative py-12 sm:py-16 xl:hidden lg:py-20">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <span className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6d3c9] bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#2e4b38] uppercase shadow-sm">
              <span className="size-2 rounded-full bg-[#5b7659]" aria-hidden="true" />
              Independent label guidance
            </span>
            <h1 className="animate-fade-up font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05] font-normal tracking-[-0.02em] text-balance text-[#1d2a21]">
              Know what’s inside
              <br />
              the bottle.
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-[54ch] text-lg leading-relaxed text-[#2f3d33]"
              style={{ animationDelay: "120ms" }}
            >
              Clear label explanations. Independent quality seals.
              <br />
              No paid rankings.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#facts-explorer"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#2e4b38] px-7 text-base font-medium text-white shadow-lg sm:w-auto"
              >
                Explore Labels <ArrowRight className="size-5" aria-hidden="true" />
              </a>
              <Link
                to="/about"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-7 text-base font-medium text-[#1d2a21] sm:w-auto"
              >
                <ShieldCheck className="size-5 text-[#2e4b38]" aria-hidden="true" strokeWidth={1.6} />
                What We Stand For
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/images/magnesium-bottle-cutout.jpg"
              alt="Magnesium bisglycinate 200 mg elemental supplement bottle"
              draggable={false}
              loading="lazy"
              className="mx-auto mt-10 w-full max-w-[500px] mix-blend-multiply select-none lg:mt-0"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:mt-12">
          {CARDS.map(({ title, body, Icon }) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_24px_-14px_rgba(40,45,35,0.28)]">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#d6dfcf] text-[#5b7659]">
                <Icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wide text-[#1d2a21] uppercase">{title}</p>
                <p className="mt-1 text-xs leading-snug text-[#4f5b52]">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
