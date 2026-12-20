import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoSite } from "@/app/components/DemoExperience";
import { demos, getInsightBySlug, getServiceBySlug } from "@/lib/demos";

type DemoRouteProps = {
  params: Promise<{ industry: string; page?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string; page?: string[] }>;
}): Promise<Metadata> {
  const { industry, page } = await params;
  const demo = demos[industry];
  if (!demo) return { title: "Demo not found" };
  const section = page?.[0] ?? "home";
  const slug = page?.[1];

  if (section === "services" && slug) {
    const service = getServiceBySlug(demo, slug);
    if (service) {
      return {
        title: `${service.title} | ${demo.brand}`,
        description: service.tagline,
      };
    }
  }
  if (section === "insights" && slug) {
    const insight = getInsightBySlug(demo, slug);
    if (insight) {
      return {
        title: `${insight.title} | ${demo.brand}`,
        description: insight.excerpt,
      };
    }
  }
  const sectionTitles: Record<string, string> = {
    home: `${demo.brand} — ${demo.short}`,
    about: `About | ${demo.brand}`,
    services: `Services & Offerings | ${demo.brand}`,
    insights: `Insights & Guides | ${demo.brand}`,
    contact: `Contact | ${demo.brand}`,
  };
  return {
    title: sectionTitles[section] ?? `${demo.brand} — ${demo.short}`,
    description: demo.summary,
  };
}

function firstString(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

async function ResolvedDemoPage({ params, searchParams }: DemoRouteProps) {
  const { industry, page } = await params;
  const demo = demos[industry];
  if (!demo) notFound();

  const currentPage = page?.[0] ?? "home";
  const detailSlug = page?.[1];
  const extra = page?.[2];

  if (extra) notFound();
  if (
    !["home", "about", "services", "insights", "contact"].includes(currentPage)
  ) {
    notFound();
  }

  if (detailSlug) {
    if (currentPage === "services" && !getServiceBySlug(demo, detailSlug)) {
      notFound();
    }
    if (currentPage === "insights" && !getInsightBySlug(demo, detailSlug)) {
      notFound();
    }
    if (!["services", "insights"].includes(currentPage)) {
      notFound();
    }
  }

  const sp = await searchParams;
  const query = {
    topic: firstString(sp.topic),
    checkin: firstString(sp.checkin),
    checkout: firstString(sp.checkout),
    guests: firstString(sp.guests),
    q: firstString(sp.q),
  };

  return (
    <DemoSite
      key={`${industry}-${currentPage}-${detailSlug ?? ""}`}
      demo={demo}
      industry={industry}
      page={currentPage}
      slug={detailSlug}
      query={query}
    />
  );
}

export default function DemoPage({ params, searchParams }: DemoRouteProps) {
  return (
    <Suspense fallback={<main className="business-site demo-loading" aria-busy="true" />}>
      <ResolvedDemoPage params={params} searchParams={searchParams} />
    </Suspense>
  );
}
