import type { Metadata } from "next";
import SolarSystem3D from "@/components/SolarSystem3D";

export const metadata: Metadata = {
  title: "3D Solar System Museum | MEMORY",
  description: "Explore the Solar System in an interactive real-time 3D exhibition.",
};

export default function SolarSystem3DPage() {
  return <SolarSystem3D />;
}
