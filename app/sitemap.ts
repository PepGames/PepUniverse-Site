import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://pepuniverse.com"; return [{ url: base, changeFrequency: "monthly", priority: 1 }, { url: `${base}/privacy`, changeFrequency: "yearly", priority: .2 }, { url: `${base}/terms`, changeFrequency: "yearly", priority: .2 }]; }
