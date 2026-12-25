import type { MetadataRoute } from "next";
const topics = ["cosmos","earth","life","ancient","science","future"];
export default function sitemap(): MetadataRoute.Sitemap {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configured) return [];
  const base = configured.replace(/\/$/, "");
  return [{ url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...topics.map(slug => ({ url: base + "/topics/" + slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }))];
}
