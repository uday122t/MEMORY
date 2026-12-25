import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://memory-golelocams-5251.vercel.app";
  return { rules: { userAgent: "*", allow: "/" }, ...(base ? { sitemap: base.replace(/\/$/, "") + "/sitemap.xml" } : {}) };
}
