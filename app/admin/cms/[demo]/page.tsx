import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { demoList, demos } from "@/lib/demos";
import { DemoCmsEditor } from "./DemoCmsEditor";

type Props = {
  params: Promise<{ demo: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { demo } = await params;
  const item = demos[demo];
  if (!item) return { title: "Demo CMS not found" };
  return {
    title: `${item.brand} CMS | Admin`,
    description: `Dedicated CMS editor for ${item.name}.`,
  };
}

async function ResolvedCms({ params }: Props) {
  const { demo } = await params;
  const item = demos[demo];
  if (!item) notFound();
  const allDemos = demoList.map((d) => ({
    id: d.id,
    brand: d.brand,
    name: d.name,
    accent: d.palette.accent,
  }));
  return <DemoCmsEditor demo={item} allDemos={allDemos} />;
}

export default function DemoCmsPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div style={{ padding: 48, textAlign: "center", color: "#657068" }}>
          Loading CMS editor...
        </div>
      }
    >
      <ResolvedCms params={params} />
    </Suspense>
  );
}
