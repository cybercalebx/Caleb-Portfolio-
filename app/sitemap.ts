import type { MetadataRoute } from "next";
import { CV_URL } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...(CV_URL ? [{ url: `${SITE_URL}${CV_URL}`, lastModified: now, priority: 0.6 }] : []),
    { url: `${SITE_URL}/llms.txt`, lastModified: now, priority: 0.3 },
  ];
}
