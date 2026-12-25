import type { Metadata } from "next";
import ImmersiveMuseum from "@/components/ImmersiveMuseum";
export const metadata: Metadata = { title: "The Living Museum | MEMORY", description: "Walk through interactive 3D interpretations of ancient places and explore their history at your own pace." };
export default function MuseumPage(){ return <ImmersiveMuseum />; }
