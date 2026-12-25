import type { MetadataRoute } from "next";
import { historicalRecords } from "@/data/historical-records";

const routes = [
  "",
  "/about",
  "/museum",
  "/atlas",
  "/timeline",
  "/editorial-standards",
  "/privacy",
  "/terms",
  ...["cosmos", "earth", "life", "ancient", "science", "future"].map(slug => "/topics/" + slug),
  ...historicalRecords.map(record => "/atlas/" + record.id),
  "/atlas/constantinople1453"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? "https://memory-golelocams-5251.vercel.app";
  const base = configured.replace(/\/$/, "");
  return routes.map((route) => ({
    url: base + route,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/topics/") ? 0.8 : 0.6
  }));
}
