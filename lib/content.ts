/**
 * Single source of truth for every piece of copy and every link on the site.
 * Edit here, not inside components.
 */

export const PERSON = {
  name: "Caleb Andrew Omojowo",
  shortName: "Caleb",
  location: "Nigeria",
  email: "Andrewcaleb608@gmail.com",
  whatsapp: "https://wa.me/2349063155041",
  whatsappDisplay: "+234 906 315 5041",
  linkedin: "https://www.linkedin.com/in/caleb-andrew-omojowo-160a85295",
  github: "https://github.com/cybercalebx",
};

/**
 * CV download. Set this to the file path (for example "/docs/caleb-omojowo-cv.pdf")
 * once the CV has been added to /public/docs. While it is null, the site shows a
 * "CV coming soon" state with an email request link instead of a broken download.
 */
export const CV_URL: string | null = "/docs/caleb-andrew-omojowo-cv.pdf";

export const NAV = [
  { id: "automation", label: "Automation", index: "01" },
  { id: "security", label: "Security", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "about", label: "About", index: "04" },
  { id: "credentials", label: "Credentials", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

/* ------------------------------------------------------------------ */
/* Automation                                                          */
/* ------------------------------------------------------------------ */

export type WorkflowStage = {
  id: string;
  stage: string;
  title: string;
  capability: string;
  body: string;
  payload: string;
};

/** Each stage of the demonstration workflow, in order. The payloads are illustrative. */
export const WORKFLOW: WorkflowStage[] = [
  {
    id: "input",
    stage: "Input",
    title: "A request arrives",
    capability: "System integrations",
    body: "A form submission, an email or a WhatsApp message enters the system. Every source is normalised into the same shape, so nothing downstream cares where it came from.",
    payload: `{
  "source": "contact_form",
  "name": "Ada",
  "message": "Can you quote for a site audit?"
}`,
  },
  {
    id: "validate",
    stage: "Validate",
    title: "Clean before you trust",
    capability: "Workflow automation",
    body: "Required fields are checked, input is sanitised and obvious spam is dropped. The cheapest step in a workflow is the one that stops bad data early.",
    payload: `{
  "valid": true,
  "sanitised": true,
  "spam": false
}`,
  },
  {
    id: "classify",
    stage: "Classify",
    title: "Understand the intent",
    capability: "AI-powered workflows",
    body: "A language model or a rule set reads the message and labels it: a quote request, a support question, a partnership enquiry. This is where intelligence replaces a person reading every inbox.",
    payload: `{
  "intent": "quote_request",
  "topic": "security_audit",
  "priority": "normal"
}`,
  },
  {
    id: "decide",
    stage: "Decide",
    title: "Route by rules, not by memory",
    capability: "Business process optimisation",
    body: "The label decides the path. Quotes go to sales, support goes to a ticket, everything gets an acknowledgement. The process is written down once and runs the same way every time.",
    payload: `{
  "route": ["crm", "notify", "reply"]
}`,
  },
  {
    id: "output",
    stage: "Output",
    title: "Act in the tools people already use",
    capability: "Intelligent systems",
    body: "A CRM record is created, the team is notified and the sender gets a reply within seconds. The workflow ends where real work happens.",
    payload: `{
  "crm": "record_created",
  "team": "notified",
  "reply": "sent"
}`,
  },
];

export const APA_URL = "https://www.automationprimeafrica.com";

/** Real places where automation thinking has been applied. Keep this list honest. */
export const AUTOMATION_APPLIED = [
  {
    label: "This portfolio",
    title: "Contact pipeline",
    flow: ["Form", "API route", "SMTP", "Inbox"],
    body: "The contact form on this site posts to a server route that validates the message and delivers it by email.",
  },
  {
    label: "Umuco Luxury",
    title: "WhatsApp ordering",
    flow: ["Product", "Prefilled order", "WhatsApp chat"],
    body: "Each product opens a WhatsApp chat with the order already written, so a customer orders in one tap.",
  },
  {
    label: "This portfolio",
    title: "FAQ assistant",
    flow: ["Question", "Keyword rules", "Answer"],
    body: "A small rule-based assistant answers common questions about my work and hands off to WhatsApp or email.",
  },
  {
    label: "Automation Prime Africa",
    url: APA_URL,
    title: "Marketing team",
    flow: ["Campaign", "Leads", "Conversations"],
    body: "As part of the marketing team I help businesses understand what AI automation can do for them.",
  },
];

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

export type SecurityPhase = {
  id: string;
  index: string;
  title: string;
  tool: string;
  attack?: string;
  body: string;
  log: string[];
};

/** A lab-style scenario, reconstructed to explain how the tools fit together. Not live data. */
export const SECURITY_PHASES: SecurityPhase[] = [
  {
    id: "map",
    index: "01",
    title: "Map the environment",
    tool: "Ubuntu · network design",
    body: "Before anything can be defended it has to be understood: which hosts exist, what they expose and where traffic can be observed.",
    log: [
      "lab-net 10.0.10.0/24",
      "web-01   ubuntu 22.04   :80 :443",
      "srv-01   ubuntu 22.04   :22",
      "sensor   suricata       span port",
      "siem     wazuh manager  :1514",
    ],
  },
  {
    id: "recon",
    index: "02",
    title: "Recon from the attacker’s side",
    tool: "Nmap",
    attack: "T1046 · Network Service Discovery",
    body: "An Nmap scan shows what an attacker would see first: open ports, service versions and the shape of the network.",
    log: [
      "$ nmap -sV 10.0.10.0/24",
      "10.0.10.21  22/tcp  open  ssh",
      "10.0.10.20  80/tcp  open  http",
      "10.0.10.20 443/tcp  open  https",
    ],
  },
  {
    id: "exploit",
    index: "03",
    title: "Test the weak point",
    tool: "Burp Suite · Metasploit",
    attack: "T1190 · Exploit Public-Facing Application",
    body: "The web application is tested for OWASP Top 10 issues with Burp Suite, and known weaknesses are exercised with Metasploit inside the lab.",
    log: [
      "burp  > intercept POST /login",
      "burp  > param user = ' OR 1=1--",
      "msf6  > use auxiliary/scanner/http/...",
      "msf6  > run",
    ],
  },
  {
    id: "detect",
    index: "04",
    title: "Detect it on the wire",
    tool: "Suricata → Wazuh",
    body: "The sensor matches the traffic against IDS rules and raises an alert. Wazuh collects it alongside host logs, so one view shows what happened and where.",
    log: [
      "suricata  ALERT  scan activity detected",
      "suricata  ALERT  suspicious HTTP request",
      "wazuh     rule fired  level 10",
      "wazuh     agent web-01  correlated",
    ],
  },
  {
    id: "analyse",
    index: "05",
    title: "Analyse and respond",
    tool: "Wireshark · MITRE ATT&CK",
    attack: "Map → contain → harden",
    body: "Packet captures confirm what the alert claimed. The behaviour is mapped to MITRE ATT&CK, then the fix is written up: block, patch, monitor.",
    log: [
      "wireshark  tcp.stream eq 14",
      "att&ck     T1046 → T1190",
      "action     block source at firewall",
      "action     patch input validation",
    ],
  },
];

export const SECURITY_AREAS = [
  "SOC analysis",
  "Security monitoring",
  "Vulnerability assessment",
  "Threat analysis",
  "Network security",
  "Linux environments",
  "Web application security",
] as const;

export type Tool = { name: string; role: string; areas: number[] };

/** areas[] indexes SECURITY_AREAS. */
export const SECURITY_TOOLS: Tool[] = [
  { name: "Wazuh", role: "SIEM · host monitoring", areas: [0, 1, 3, 5] },
  { name: "Suricata", role: "Network IDS", areas: [0, 1, 3, 4] },
  { name: "Wireshark", role: "Packet analysis", areas: [0, 3, 4] },
  { name: "Nmap", role: "Discovery · scanning", areas: [2, 4] },
  { name: "Metasploit", role: "Exploitation (lab)", areas: [2, 3] },
  { name: "Burp Suite", role: "Web app testing", areas: [2, 6] },
  { name: "Ubuntu", role: "Linux administration", areas: [4, 5] },
  { name: "MITRE ATT&CK", role: "Threat framework", areas: [0, 1, 3] },
  { name: "VirusTotal", role: "File & hash reputation", areas: [0, 3] },
  { name: "Kali Linux", role: "Testing platform", areas: [2, 4, 5] },
];

export const LABS = [
  "SOC analysis",
  "Malware triage (VirusTotal)",
  "DNS reconnaissance",
  "Vulnerability assessment",
  "Web security",
  "Network security",
  "Ubuntu administration",
  "Metasploit practice",
  "Burp Suite",
  "Log analysis",
  "Incident response",
];

export type LabEntry = { title: string; tools: string[]; body: string; shots: { label: string; src: string }[] };

/** Screenshots from Caleb's own lab sessions. Linked, never shown inline. */
export const LAB_EVIDENCE: LabEntry[] = [
  {
    title: "Wazuh alerts mapped to MITRE ATT&CK",
    tools: ["Wazuh", "VirusTotal", "MITRE ATT&CK"],
    body: "Wazuh with the VirusTotal integration flagging a test malware file (T1203), alongside sudo and PAM login events, each mapped to an ATT&CK technique.",
    shots: [{ label: "View screenshot", src: "/lab/wazuh-mitre-virustotal.webp" }],
  },
  {
    title: "Hash triage on VirusTotal",
    tools: ["VirusTotal"],
    body: "Checking a file hash against 69 engines. The sample is the EICAR antivirus test file, used to confirm detections work.",
    shots: [{ label: "View screenshot", src: "/lab/virustotal-eicar.webp" }],
  },
  {
    title: "DNS traffic analysis",
    tools: ["Wireshark", "Kali Linux"],
    body: "Capturing traffic on a lab interface and filtering DNS queries and responses to see which hosts a machine resolves.",
    shots: [{ label: "View screenshot", src: "/lab/wireshark-dns.webp" }],
  },
  {
    title: "Passive DNS reconnaissance",
    tools: ["DNSDumpster"],
    body: "Mapping a domain’s subdomains, hosting networks and exposed service banners from public DNS data.",
    shots: [{ label: "View screenshot", src: "/lab/dnsdumpster-recon.webp" }],
  },
  {
    title: "Exploit research: vsftpd 2.3.4 and MySQL",
    tools: ["Searchsploit", "Metasploit"],
    body: "Looking up known vulnerabilities for service versions found during scanning, then locating the matching Metasploit modules.",
    shots: [
      { label: "Searchsploit", src: "/lab/searchsploit-vsftpd.webp" },
      { label: "Metasploit", src: "/lab/metasploit-console.webp" },
      { label: "MySQL search", src: "/lab/metasploit-mysql-search.webp" },
    ],
  },
  {
    title: "Linux networking and permissions",
    tools: ["Kali Linux", "Ubuntu"],
    body: "Reading interface configuration and managing file permissions with chmod in a virtualised Kali environment.",
    shots: [
      { label: "Network config", src: "/lab/kali-network.webp" },
      { label: "Permissions", src: "/lab/linux-permissions.webp" },
    ],
  },
];

/** Facts copied from /public/docs/botium-toys-security-audit.pdf. */
export const AUDIT = {
  title: "Botium Toys — Internal Security Assessment",
  date: "April 2026",
  file: "/docs/botium-toys-security-audit.pdf",
  risk: "8 / 10 · High",
  controls: [
    { name: "Firewall", status: "Implemented" },
    { name: "Antivirus", status: "Implemented" },
    { name: "CCTV / physical", status: "Implemented" },
    { name: "Encryption", status: "Missing" },
    { name: "Backups", status: "Missing" },
    { name: "IDS", status: "Missing" },
    { name: "Least privilege", status: "Missing" },
  ],
  compliance: [
    { name: "PCI DSS", status: "Non-compliant" },
    { name: "GDPR", status: "Partial" },
    { name: "SOC 1 & 2", status: "Partial" },
  ],
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; alt: string; label: string; width: number; height: number };

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  contribution: string;
  stack: string[];
  status?: string;
  live: string;
  github?: string;
  shots?: Shot[];
  note?: string;
  /** The live site refuses to be shown inside a frame, so the Live tab links out instead. */
  noFrame?: boolean;
};

export const PROJECTS: Record<string, Project> = {
  shield: {
    slug: "apa-shield",
    index: "01",
    name: "APA Shield",
    kind: "Cybersecurity · exposure scanning",
    summary:
      "A security dashboard that checks an email address for breach exposure, audits a domain’s email security records (SPF, DKIM, DMARC, SSL, DNSSEC) and verifies links for phishing, malware and redirects, then turns each result into a score and clear next steps.",
    problem:
      "Most people and small businesses only find out an account or domain is exposed after it has been abused. The warning signs exist, but they are scattered and written for specialists.",
    contribution:
      "Designed and built the product end to end: the dashboard, email, domain, full and link scans, scoring and results views, reports, alerts, notifications, settings, light and dark themes, and sign-in with a guest demo mode.",
    stack: ["React 19", "Vite", "Supabase (auth, database, edge functions)", "Vercel"],
    status:
      "Demo mode. Scan results are simulated until the breach-lookup and DNS-check services are connected, and the app labels them that way.",
    live: "https://apa-shield.vercel.app",
    github: "https://github.com/cybercalebx/Apa-shield-",
    shots: [
      { src: "/projects/apa-shield-dashboard.webp", alt: "APA Shield dashboard with email, domain, link verification and full scan options in a purple sidebar layout", label: "Dashboard", width: 1440, height: 900 },
      { src: "/projects/apa-shield-scan.webp", alt: "APA Shield scan screen with email, domain and full scan modes and a demo-mode notice", label: "Scan", width: 1440, height: 900 },
      { src: "/projects/apa-shield-results.webp", alt: "APA Shield email scan results with security score, breaches found and urgent actions", label: "Result", width: 1440, height: 900 },
    ],
  },
  umuco: {
    slug: "umuco-luxury",
    index: "02",
    name: "Umuco Luxury",
    kind: "E-commerce · fashion",
    summary:
      "The online storefront for a fashion brand selling Mushanana outfits inspired by African heritage. Modern fashion, African soul.",
    problem:
      "The brand needed a place to present its collection beautifully and take orders without the cost and friction of a full checkout system.",
    contribution:
      "Built the storefront: collection pages, product details, cart, newsletter signup, WhatsApp ordering with prefilled messages, and the SEO and social-sharing metadata.",
    stack: ["HTML", "CSS", "JavaScript", "WhatsApp ordering", "SEO / Open Graph"],
    live: "https://www.umucoluxury.com",
    noFrame: true,
    shots: [
      { src: "/projects/umuco-home.webp", alt: "Umuco Luxury home page on a phone: Modern Fashion, African Soul", label: "Home", width: 780, height: 1382 },
      { src: "/projects/umuco-collection.webp", alt: "Umuco Luxury collection with Mushanana outfits and View Details buttons", label: "Collection", width: 780, height: 1382 },
      { src: "/projects/umuco-about.webp", alt: "Umuco Luxury about section with a rail of Mushanana outfits", label: "About", width: 780, height: 1382 },
    ],
  },
  lab: {
    slug: "apa-security-lab",
    index: "03",
    name: "APA Security Lab",
    kind: "Security monitoring dashboard",
    summary:
      "A private dashboard for unified security monitoring across applications, with accounts, sign-in and password recovery.",
    problem:
      "Watching several apps means jumping between several places. One authenticated view makes it easier to notice when something changes.",
    contribution: "Built the application and its authentication flow: sign-in, registration and password reset.",
    stack: ["Web application", "Authentication", "Vercel"],
    live: "https://apa-security-lab.vercel.app",
    note: "Sign-in required. Screenshots are from my signed-in account on a phone.",
    noFrame: true,
    shots: [
      { src: "/projects/security-lab-overview.webp", alt: "APA Security Lab dashboard with login events, failed logins and security alerts", label: "Overview", width: 780, height: 1382 },
      { src: "/projects/security-lab-events.webp", alt: "APA Security Lab login events and events-by-type chart", label: "Events", width: 780, height: 1382 },
    ],
  },
  ledger: {
    slug: "prime-ledger",
    index: "04",
    name: "Prime Ledger",
    kind: "Security training target",
    summary:
      "A fictional wallet built for authorised security training. Practice accounts, fictional data and no real funds.",
    problem:
      "Security skills need somewhere safe to practise. A realistic but fictional finance app gives learners a target that behaves like the real thing without real risk.",
    contribution: "Built the practice application: accounts, sign-in, password reset and clear demo-only safeguards throughout.",
    stack: ["Next.js", "Authentication", "Vercel"],
    live: "https://prime-ledger-next.vercel.app",
    note: "Demo only. No real funds.",
    noFrame: true,
  },
  veyra: {
    slug: "veyra-estates",
    index: "05",
    name: "Veyra Estates",
    kind: "Real estate · cinematic web",
    summary:
      "A luxury residences website told as a slow, cinematic walkthrough: the tower, the garden, the living room, the details, the lounge and the terrace.",
    problem:
      "Luxury property is sold on atmosphere, and a list of rooms with photos does not carry it.",
    contribution: "Designed and built the scroll-driven walkthrough, the chaptered navigation and the enquiry path.",
    stack: ["Scroll-driven storytelling", "Responsive design", "Vercel"],
    live: "https://veyra-estates-puce.vercel.app",
  },
};

/* ------------------------------------------------------------------ */
/* About, experience, credentials                                      */
/* ------------------------------------------------------------------ */

export const TIMELINE: { when: string; title: string; org: string; url?: string; body: string }[] = [
  {
    when: "Apr 2026",
    title: "Google Cybersecurity Certificate coursework",
    org: "Google · Coursera",
    body: "Completed Foundations of Cybersecurity and Play It Safe: Manage Security Risks. Wrote the Botium Toys security audit.",
  },
  {
    when: "Aug 2026",
    title: "Cybersecurity training programme",
    org: "TS Academy",
    body: "Completed a four-month cybersecurity training programme, satisfying all programme requirements. Certified August 21, 2026.",
  },
  {
    when: "Aug 2026 — now",
    title: "Marketing Team Member",
    org: "Automation Prime Africa",
    url: APA_URL,
    body: "Part of the marketing team: digital campaigns, content, lead generation and customer engagement for a company that builds AI automation solutions.",
  },
  {
    when: "Ongoing",
    title: "Self-directed practice",
    org: "TryHackMe · PortSwigger Web Security Academy · Linux",
    body: "Labs, write-ups and building tools like APA Shield to turn what I learn into something that runs.",
  },
];

export type Credential = {
  title: string;
  issuer: string;
  date: string;
  id?: string;
  /** Where "View certificate" takes visitors. */
  view: string;
};

export const CREDENTIALS: Credential[] = [
  {
    title: "Cybersecurity — 4-month training programme",
    issuer: "TS Academy",
    date: "August 21, 2026",
    id: "TSKZB39Y9QHRYR",
    view: "https://certificates.tsacademyonline.com/student/dashboard",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    date: "April 23, 2026",
    view: "https://coursera.org/verify/WEPWHWEOPJ2X",
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google · Coursera",
    date: "April 28, 2026",
    view: "https://coursera.org/verify/5JOZWFX60WUH",
  },
];

export const CAPABILITIES = [
  {
    area: "Automation",
    primary: true,
    items: ["Workflow design", "Process mapping", "AI-assisted workflows", "System integrations", "WhatsApp & email flows"],
  },
  {
    area: "Cybersecurity",
    primary: true,
    items: ["SOC analysis", "Vulnerability assessment", "Security monitoring", "Threat analysis", "Email & domain security", "Security auditing", "OWASP Top 10"],
  },
  {
    area: "Web development",
    primary: false,
    items: ["Next.js", "React", "JavaScript / TypeScript", "Python", "HTML & CSS", "Responsive design", "API integration"],
  },
];
