import { portfolioData } from "../data.js";

export interface SkillMatchResult {
  skill: string;
  projectIds: string[];
  certificationTitles: string[];
  experienceRoles: string[];
}

const SKILL_MATCH_MAP: Record<
  string,
  {
    projectIds: string[];
    certificationTitles: string[];
    experienceRoles: string[];
  }
> = {
  Python: {
    projectIds: ["lifeline"],
    certificationTitles: [
      "The Complete Data Structures and Algorithms Course in Python",
      "Data Analysis Using Python",
      "Data Visualization Using Python",
    ],
    experienceRoles: ["Participant, HackVerse 2.0 (MAHE)"],
  },
  "Data Structures & Algorithms": {
    projectIds: [],
    certificationTitles: [
      "The Complete Data Structures and Algorithms Course in Python",
    ],
    experienceRoles: [],
  },
  "Data Analysis (Python)": {
    projectIds: [],
    certificationTitles: ["Data Analysis Using Python"],
    experienceRoles: [],
  },
  "Data Visualization (Python)": {
    projectIds: [],
    certificationTitles: ["Data Visualization Using Python"],
    experienceRoles: [],
  },
  "IBM Bob": {
    projectIds: ["lifeline"],
    certificationTitles: ["HackVerse 2.0 — Certificate of Participation"],
    experienceRoles: ["Participant, HackVerse 2.0 (MAHE)"],
  },
  "Artificial Intelligence": {
    projectIds: ["lifeline"],
    certificationTitles: [
      "HackVerse 2.0 — Certificate of Participation",
      "Data Analysis Using Python",
      "Data Visualization Using Python",
    ],
    experienceRoles: ["Participant, HackVerse 2.0 (MAHE)"],
  },
  "Machine Learning": {
    projectIds: ["lifeline"],
    certificationTitles: [
      "Data Analysis Using Python",
      "Data Visualization Using Python",
    ],
    experienceRoles: [],
  },
  "Software Development": {
    projectIds: ["blogdex", "lifeline"],
    certificationTitles: [
      "The Complete Data Structures and Algorithms Course in Python",
      "HackVerse 2.0 — Certificate of Participation",
    ],
    experienceRoles: ["Participant, HackVerse 2.0 (MAHE)"],
  },
  "React.js": {
    projectIds: ["blogdex"],
    certificationTitles: [],
    experienceRoles: [],
  },
  JavaScript: {
    projectIds: ["blogdex"],
    certificationTitles: [],
    experienceRoles: [],
  },
  Supabase: {
    projectIds: ["blogdex"],
    certificationTitles: [],
    experienceRoles: [],
  },
  PostgreSQL: {
    projectIds: ["blogdex"],
    certificationTitles: [],
    experienceRoles: [],
  },
};

export function getSkillMatches(skill: string | null): SkillMatchResult | null {
  if (!skill) return null;
  const mapped = SKILL_MATCH_MAP[skill];
  if (mapped) {
    return { skill, ...mapped };
  }

  const normalized = skill.toLowerCase();
  const projectIds = portfolioData.projects.items
    .filter((p) => {
      const text = [
        p.title,
        p.summary,
        ...(p.tags ?? []),
        ...(p.highlights ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(normalized);
    })
    .map((p) => p.id);

  const certificationTitles = portfolioData.certifications.items
    .filter((c) =>
      `${c.title} ${c.issuer} ${c.meta ?? ""}`
        .toLowerCase()
        .includes(normalized)
    )
    .map((c) => c.title);

  const experienceRoles = portfolioData.experience.items
    .filter((e) =>
      `${e.role} ${e.organization} ${e.summary}`
        .toLowerCase()
        .includes(normalized)
    )
    .map((e) => e.role);

  return {
    skill,
    projectIds,
    certificationTitles,
    experienceRoles,
  };
}
