import type { Metadata } from "next";
import HistoricalAtlas3D from "@/components/HistoricalAtlas3D";

export const metadata: Metadata = {
 title: "Historical Atlas 3D | MEMORY",
 description: "Explore human history, civilizations, archaeological sites and historical eras on an interactive 3D globe.",
};

export default function HistoricalAtlasPage() {
 return <HistoricalAtlas3D />;
}
