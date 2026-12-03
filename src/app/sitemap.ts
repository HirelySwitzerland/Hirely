import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [["", 1], ["/hr-abteilung", 0.8], ["/personalberatung", 0.8], ["/demo", 0.6], ["/datenschutz", 0.3], ["/impressum", 0.3]];
  return pages.map(([p, priority]) => ({ url: `${SITE_URL}${p}`, changeFrequency: p ? "yearly" : "monthly", priority }));
}
