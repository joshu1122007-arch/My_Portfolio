import { portfolioData } from "../data.js";

export function buildReferralIntro(): string {
  const { hero, contact, projects } = portfolioData;
  const blogdex = projects.items.find((p) => p.id === "blogdex");
  const blogdexLink = blogdex?.demoUrl || blogdex?.githubUrl || contact.github;

  return [
    `${hero.name} — B.Tech CSE (AI & ML) undergraduate at REVA University, Bengaluru (Expected 2029), seeking Software Engineering & AI/ML internships.`,
    `Featured builds: BlogDex (full-stack social blogging platform on React, Supabase & PostgreSQL · ${blogdexLink}) and Lifeline (AI healthcare platform built in 36 hrs at HackVerse 2.0).`,
    `GitHub: ${contact.github} | LinkedIn: ${contact.linkedin} | Email: ${contact.email}`,
  ].join("\n");
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe contexts
    }
  }

  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
