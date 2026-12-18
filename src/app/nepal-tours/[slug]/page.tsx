import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { getCollection, getCollectionsByCategory, getPackagesByCollection } from "@/lib/public-data";

export async function generateStaticParams() {
  return (await getCollectionsByCategory("nepal-tours")).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const col = await getCollection("nepal-tours", slug);
  if (!col) return {};
  return { title: col.title, description: col.description };
}

function PageFallback() {
  return <div className="min-h-screen bg-brand-mist" />;
}

export default function NepalTourCollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PageFallback />}>
      <NepalTourCollectionContent params={params} />
    </Suspense>
  );
}

async function NepalTourCollectionContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = await getCollection("nepal-tours", slug);
  if (!col) notFound();

  return (
    <CollectionPageView
      category="nepal-tours"
      activeCollectionSlug={col.slug}
      heroTitle={col.title}
      heroSubtitle={col.description}
      heroImage={col.heroImage}
      sectionHeading={col.sectionHeading}
      sectionSubtitle={col.subtitle}
      items={await getPackagesByCollection(col.slug)}
    />
  );
}
