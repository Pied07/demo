import type { Metadata } from "next";
import { SoftwareDirectory } from "../components/SoftwareDirectory";

export const metadata: Metadata = {
  title: "Marsment — 20 Software Demo Portfolio",
  description:
    "Explore 20 uniquely themed, fully functional software demos with analytics graphs and interactive CRUD modules.",
};

export default function SoftwareDirectoryPage() {
  return <SoftwareDirectory />;
}
