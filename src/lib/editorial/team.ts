import { SITE_CONFIG } from "@/lib/site-config";
import { ORG_ID, absoluteUrl } from "@/lib/seo";

/** One address for the whole editorial team. */
export const TEAM_EMAIL = SITE_CONFIG.contactEmail;

export interface TeamMember {
  /** URL fragment on /team, also the JSON-LD Person @id suffix. */
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string;
  photo: string;
  photoAlt: string;
  links: { label: string; href: string }[];
}

export const TEAM: TeamMember[] = [
  {
    id: "adam-green",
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
    id: "tal-slavin",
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
    id: "lori-adam",
    name: "Lori Adam",
    role: "Digital Operations",
    bio: "Lori Adam supports digital operations and research execution across VitaminsandSupplement.com and the network's other sites. She is based in Tel Aviv–Yafo, Israel.",
    focus: "Digital operations, research execution, site upkeep",
    photo: "/images/team/lori-adam.webp",
    photoAlt: "Portrait of Lori Adam, smiling, with a straight bob and round glasses, in a dark blazer",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/lori-adam-a92196250/" }],
  },
];


export function getTeamMember(id: string): TeamMember {
  const member = TEAM.find((m) => m.id === id);
  if (!member) throw new Error(`Unknown team member: ${id}`);
  return member;
}

/** Byline for every guide: written by the Writer & Editor, edited by the Content Manager. */
export const GUIDE_AUTHOR = getTeamMember("tal-slavin");
export const GUIDE_EDITOR = getTeamMember("adam-green");

export function personId(member: TeamMember): string {
  return `${absoluteUrl("/team")}#${member.id}`;
}

/** Schema.org Person for a team member; shared by /team and guide bylines. */
export function personLd(member: TeamMember) {
  return {
    "@type": "Person",
    "@id": personId(member),
    name: member.name,
    url: personId(member),
    jobTitle: member.role,
    description: member.bio,
    image: absoluteUrl(member.photo),
    worksFor: { "@id": ORG_ID },
    knowsAbout: member.focus.split(",").map((s) => s.trim()),
    sameAs: member.links.map((l) => l.href),
  };
}
