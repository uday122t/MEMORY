import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEMORY — The Living Archive",
  description: "A digital home for the stories, places, people and heritage that must never be forgotten.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}