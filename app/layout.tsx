import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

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
  metadataBase: new URL("https://caleb-portfolio-bice.vercel.app"),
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
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
