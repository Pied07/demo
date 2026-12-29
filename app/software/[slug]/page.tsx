import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SoftwareApp } from "@/app/components/SoftwareApp";
import { getSoftwareConfig, softwareMetaMap } from "@/lib/software-registry";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = softwareMetaMap[slug];
  if (!meta) return { title: "Software not found" };
  return {
    title: `${meta.name} — ${meta.brand} | Marsment Demo`,
    description: meta.tagline,
  };
}

async function ResolvedSoftware({ params }: Props) {
  const { slug } = await params;
  const config = getSoftwareConfig(slug);
  if (!config) notFound();
  return <SoftwareApp key={config.slug} config={config} />;
}

export default function SoftwarePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#0f172a",
            color: "#e2e8f0",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Loading software workspace...
        </div>
      }
    >
      <ResolvedSoftware params={params} />
    </Suspense>
  );
}
