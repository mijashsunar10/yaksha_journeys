import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PackageForm } from "@/components/admin/PackageForm";
import { PageHeader } from "@/components/admin/ui";
import { getPackageBySlug, packages } from "@/data/catalog";

export const metadata: Metadata = { title: "Edit Package" };

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

async function EditPackageContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getPackageBySlug(slug);
  if (!trip) notFound();

  return (
    <>
      <PageHeader title={trip.title} text={`Editing /trips/${trip.slug}`} />
      <PackageForm initial={trip} />
    </>
  );
}

export default function EditPackagePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
      <EditPackageContent params={params} />
    </Suspense>
  );
}
