import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, structuredData } from "@/lib/seo";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Caleb Andrew Omojowo",
  authors: [{ name: "Caleb Andrew Omojowo", url: SITE_URL }],
  creator: "Caleb Andrew Omojowo",
  keywords: [
    "Caleb Andrew Omojowo",
    "Caleb Omojowo",
    "cybersecurity",
    "SOC analyst",
    "automation",
    "AI automation",
    "workflow automation",
    "web developer",
    "Next.js",
    "Nigeria",
    "APA Shield",
    "Automation Prime Africa",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  title: "Caleb Andrew Omojowo — Automation & Cybersecurity",
  description:
    "I build intelligent systems and I understand how to secure them. Automation, cybersecurity and software development by Caleb Andrew Omojowo.",
  openGraph: {
    title: "Caleb Andrew Omojowo — Automation & Cybersecurity",
    description: "I build intelligent systems. I understand how to secure them.",
    type: "website",
    url: "/",
    siteName: "Caleb Andrew Omojowo",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Caleb Andrew Omojowo — Automation & Cybersecurity",
    description: "I build intelligent systems. I understand how to secure them.",
  },
};

export const viewport: Viewport = {
  themeColor: "#121413",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
