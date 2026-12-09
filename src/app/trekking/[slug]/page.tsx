import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { getCollection, getCollectionsByCategory, getPackagesByCollection } from "@/data/catalog";

export function generateStaticParams() {
  return getCollectionsByCategory("trekking").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollection("trekking", slug);
  if (!col) return {};
  return { title: col.title, description: col.description };
}

function PageFallback() {
  return <div className="min-h-screen bg-brand-mist" />;
}

export default function TrekkingRegionPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PageFallback />}>
      <TrekkingRegionContent params={params} />
    </Suspense>
  );
}

async function TrekkingRegionContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = getCollection("trekking", slug);
  if (!col) notFound();

  return (
    <CollectionPageView
      category="trekking"
      activeCollectionSlug={col.slug}
      heroTitle={col.title}
      heroSubtitle={col.description}
      heroImage={col.heroImage}
      sectionHeading={col.sectionHeading}
      sectionSubtitle={col.subtitle}
      items={getPackagesByCollection(col.slug)}
    />
  );
}
