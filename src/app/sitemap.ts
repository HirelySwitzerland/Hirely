import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [["", 1], ["/hr-abteilung", 0.8], ["/personalberatung", 0.8], ["/fr", 0.9], ["/demo", 0.6], ["/fr/demo", 0.5], ["/datenschutz", 0.3], ["/impressum", 0.3]];
  return pages.map(([p, priority]) => ({ url: `${SITE_URL}${p}`, changeFrequency: priority >= 0.8 ? "monthly" : "yearly", priority }));
}
