import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Mail } from "lucide-react";
import { SiteShell } from "@/components/editorial/site-shell";
import { InnerPageHero } from "@/components/editorial/inner-page-hero";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — VitaminsandSupplement.com" },
      {
        name: "description",
        content:
          "Meet the people behind VitaminsandSupplement.com: content strategy, writing and editing, and digital operations.",
      },
    ],
  }),
  component: TeamPage,
});

const CONTACT_EMAIL = "editorial@vitaminsandsupplement.com";

interface Member {
  name: string;
  role: string;
  bio: string;
  focus: string;
  photo: string;
  photoAlt: string;
  links: { label: string; href: string }[];
}

const TEAM: Member[] = [
  {
    name: "Adam Green",
    role: "Content Manager",
    bio: "Adam Green leads content strategy, editorial planning and publishing standards at VitaminsandSupplement.com. His goal is to make supplement and food labels easier to read and evaluate.",
    focus: "Content strategy, research guides, editorial quality, publishing standards",
    photo: "/images/team/adam-green.webp",
    photoAlt: "Portrait of Adam Green, wearing round tortoiseshell glasses",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/adam-green-75b419296/" },
      { label: "Facebook", href: "https://www.facebook.com/adam.green.594345/" },
    ],
  },
  {
    name: "Tal Slavin",
    role: "Writer & Editor",
    bio: "Tal Slavin writes and edits for VitaminsandSupplement.com and the network's other sites. He covers vitamin and mineral basics, label literacy and how to shop for supplements.",
    focus: "Writing, editing, emerging technology coverage",
    photo: "/images/team/tal-slavin.webp",
    photoAlt: "Portrait of Tal Slavin, with short hair and a beard",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/tal-slavin/" },
      { label: "Instagram", href: "https://www.instagram.com/talslavin/" },
      { label: "Facebook", href: "https://www.facebook.com/tal.slavin" },
    ],
  },
  {
    name: "Lori Adam",
    role: "Digital Operations",
    bio: "Lori Adam supports digital operations and research execution across VitaminsandSupplement.com and the network's other sites. She is based in Tel Aviv–Yafo, Israel.",
    focus: "Digital operations, research execution, site upkeep",
    photo: "/images/team/lori-adam.webp",
    photoAlt: "Portrait of Lori Adam, smiling, with a straight bob and round glasses, in a dark blazer",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/lori-adam-a92196250/" }],
  },
];

function TeamPage() {
  return (
    <SiteShell>
      <InnerPageHero
        eyebrow="Team"
        title={
          <>
            The people behind <em>the label guides.</em>
          </>
        }
        lead="A small editorial team that researches, writes and maintains every guide, comparison and label walkthrough on this site."
        children={
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-12 max-w-full items-center gap-2 rounded-2xl border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800 transition hover:border-brand-400 hover:bg-brand-50 sm:rounded-full"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            <span>
              Contact the team: <span className="break-all sm:break-normal">{CONTACT_EMAIL}</span>
            </span>
          </a>
        }
      />

      <div className="editorial-container section-y-sm">
        <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {TEAM.map((m) => (
            <li
              key={m.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
                <img
                  src={m.photo}
                  alt={m.photoAlt}
                  loading="lazy"
                  className="size-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">{m.role}</p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-neutral-900">{m.name}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">{m.bio}</p>

                <div className="mt-5 rounded-xl bg-neutral-50 px-4 py-3">
                  <p className="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">Focus</p>
                  <p className="mt-1 text-sm text-neutral-800">{m.focus}</p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-3.5 gap-y-1 pt-6 text-sm">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-700 transition-colors hover:text-brand-800 pointer-fine:min-h-9"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Email
                  </a>
                  {m.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 font-semibold text-neutral-600 transition-colors hover:text-brand-700 pointer-fine:min-h-9"
                    >
                      {link.label}
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
