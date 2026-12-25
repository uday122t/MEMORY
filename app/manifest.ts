import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "MEMORY — The Living Archive", short_name: "MEMORY", description: "Explore the story of everything.", start_url: "/", display: "standalone", background_color: "#050b16", theme_color: "#050b16", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }] };
}
