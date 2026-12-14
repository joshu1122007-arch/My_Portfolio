import { portfolioData } from "../data.js";

function escapeVCardText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildAnthonyVCard(): string {
  const { hero, contact } = portfolioData;
  const cleanPhone = contact.phone.replace(/[^\d+]/g, "");
  const note =
    "B.Tech CSE (AI & ML) Student at REVA University, Bengaluru (Expected 2029). Open to Software Engineering & AI/ML internships.";

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCardText(hero.name)}`,
    "N:L;Anthony;Joshua;;",
    "ORG:REVA University",
    "TITLE:B.Tech CSE (AI & ML) Student",
    `TEL;TYPE=CELL,VOICE:${cleanPhone}`,
    `EMAIL;TYPE=INTERNET,PREF:${contact.email}`,
    "ADR;TYPE=HOME:;;Bengaluru;;;India",
    `URL:${contact.github}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${contact.linkedin}`,
    `NOTE:${escapeVCardText(note)}`,
    "END:VCARD",
  ];

  return `${lines.join("\r\n")}\r\n`;
}

export function downloadAnthonyVCard(): void {
  const vcfContent = buildAnthonyVCard();
  const blob = new Blob([vcfContent], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Anthony_Joshua_L.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
