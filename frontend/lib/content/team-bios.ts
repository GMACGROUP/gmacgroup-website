import type { TeamMember } from "@/lib/content/team-seed";
import { FOUNDER, TEAMS } from "@/lib/content/site";

export function getTeamMemberSlug(name: string): string {
  return name
    .replace(/,?\s*Esq\.?$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type TeamOverview = {
  paragraphs: string[];
  initiatives: string[];
  expertise: string[];
  education: string;
};

// Only confirmed facts go here. Add a colleague's own bio, programmes and education
// once they have supplied and approved them; until then the page shows role, team and country only.
export const MEMBER_OVERVIEWS: Record<string, TeamOverview> = {
  "raphael-sochima-ajana": {
    paragraphs: FOUNDER.bio,
    initiatives: ["Leadership 2050 Summit", "Personal Brand and Professional Positioning Series", "NIS Webinar Series"],
    expertise: ["Labour markets", "Development policy", "Capital mobilisation"],
    education: "BA and MPhil in Economics, University of Ghana.",
  },
};

const TEAM_REMIT: Record<string, string> = Object.fromEntries(TEAMS.map((t) => [t.name, t.remit]));

export function getMemberOverview(member: TeamMember): TeamOverview {
  const memberSlug = getTeamMemberSlug(member.name);
  if (MEMBER_OVERVIEWS[memberSlug]) return MEMBER_OVERVIEWS[memberSlug];

  const remit = TEAM_REMIT[member.team];
  return {
    paragraphs: [
      `${member.name} is ${/^[AEIOU]/i.test(member.position) ? "an" : "a"} ${member.position} at Gmac Group, working from ${member.country} as part of the ${member.team} team.`,
      ...(remit ? [`The ${member.team} team covers ${remit.charAt(0).toLowerCase()}${remit.slice(1)}`] : []),
    ],
    initiatives: [],
    expertise: [],
    education: "",
  };
}
