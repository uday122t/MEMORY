import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://memory-golelocams-5251.vercel.app"),\n  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://memory-golelocams-5251.vercel.app"),
  title: { default: "MEMORY — The Living Archive of Everything", template: "%s | MEMORY" },
  description: "Explore 13.8 billion years of cosmic history, Earth, life, civilizations, science, and humanity in one living digital encyclopedia.",
  applicationName: "MEMORY",
  keywords: ["history of the universe", "cosmos", "astronomy", "history", "evolution", "ancient civilizations", "science", "Earth", "digital encyclopedia"],
  openGraph: { type: "website", title: "MEMORY — The Living Archive", description: "A journey through the story of everything, from the birth of the universe to humanity's future.", siteName: "MEMORY" },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image", title: "MEMORY — The Living Archive", description: "Explore the story of everything." },
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
