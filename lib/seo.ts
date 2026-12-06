import { CAPABILITIES, CREDENTIALS, CV_URL, PERSON, PROJECTS, SECURITY_AREAS, SECURITY_TOOLS, TIMELINE } from "@/lib/content";

export const SITE_URL = "https://caleb-portfolio-bice.vercel.app";

const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

/** schema.org data that tells Google and AI assistants who Caleb is and what he has built. */
export function structuredData() {
  const personId = `${SITE_URL}/#person`;
  const skills = CAPABILITIES.flatMap((c) => c.items);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: "Caleb Andrew",
        url: SITE_URL,
        image: abs("/caleb-portrait.webp"),
        email: `mailto:${PERSON.email}`,
        jobTitle: "Automation and Cybersecurity Practitioner",
        description:
          "Caleb Andrew Omojowo works across automation, cybersecurity and software development, building practical digital solutions and making systems smarter, safer and more efficient.",
        address: { "@type": "PostalAddress", addressCountry: "NG" },
        nationality: { "@type": "Country", name: "Nigeria" },
        worksFor: {
          "@type": "Organization",
          name: "Automation Prime Africa",
          url: "https://www.automationprimeafrica.com",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Marketing Team Member",
          description: "Member of the marketing team at Automation Prime Africa.",
        },
        knowsAbout: [...SECURITY_AREAS, ...skills, ...SECURITY_TOOLS.map((t) => t.name)],
        hasCredential: CREDENTIALS.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: c.issuer },
          url: c.view,
        })),
        sameAs: [PERSON.linkedin, PERSON.github],
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: "Caleb Andrew Omojowo — Automation & Cybersecurity",
        inLanguage: "en",
        mainEntity: { "@id": personId },
      },
      ...Object.values(PROJECTS).map((p) => ({
        "@type": "CreativeWork",
        name: p.name,
        description: p.summary,
        url: p.live,
        ...(p.github ? { codeRepository: p.github } : {}),
        keywords: p.stack.join(", "),
        creator: { "@id": personId },
      })),
    ],
  };
}

/** Plain-text summary served at /llms.txt for AI assistants. Built from the same content as the page. */
export function llmsText() {
  const L: string[] = [];
  L.push(`# ${PERSON.name}`, "");
  L.push(
    "> Portfolio of Caleb Andrew Omojowo, based in Nigeria. He works across automation and cybersecurity (his two primary areas), with web development as an additional technical capability.",
    ""
  );
  L.push(`Website: ${SITE_URL}`);
  L.push(`Email: ${PERSON.email}`);
  L.push(`WhatsApp: ${PERSON.whatsappDisplay}`);
  L.push(`LinkedIn: ${PERSON.linkedin}`);
  L.push(`GitHub: ${PERSON.github}`);
  if (CV_URL) L.push(`CV (PDF): ${abs(CV_URL)}`);
  L.push("", "## Experience", "");
  for (const t of TIMELINE) L.push(`- ${t.when}: ${t.title}, ${t.org}${t.url ? ` (${t.url})` : ""}. ${t.body}`);
  L.push("", "## Projects", "");
  for (const p of Object.values(PROJECTS)) {
    L.push(`### ${p.name}`, "");
    L.push(`${p.kind}. ${p.summary}`);
    L.push(`- Problem: ${p.problem}`);
    L.push(`- Caleb's contribution: ${p.contribution}`);
    L.push(`- Stack: ${p.stack.join(", ")}`);
    L.push(`- Live: ${p.live}`);
    if (p.github) L.push(`- Code: ${p.github}`);
    L.push("");
  }
  L.push("## Cybersecurity", "");
  L.push(`Areas: ${SECURITY_AREAS.join(", ")}.`);
  L.push(`Tools: ${SECURITY_TOOLS.map((t) => t.name).join(", ")}.`, "");
  L.push("## Skills", "");
  for (const c of CAPABILITIES) L.push(`- ${c.area}: ${c.items.join(", ")}`);
  L.push("", "## Certificates", "");
  for (const c of CREDENTIALS) L.push(`- ${c.title}, ${c.issuer}, ${c.date}: ${c.view}`);
  L.push("");
  return L.join("\n");
}
