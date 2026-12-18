import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PackageForm, type AdminPackageData, type CollectionOption } from "@/components/admin/PackageForm";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toUiCategory } from "@/lib/mappers";

export const metadata: Metadata = { title: "Edit Package" };

async function EditPackageContent({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdminSession();
  const { slug } = await params;
  const [pkg, cols] = await Promise.all([
    prisma.package.findUnique({ where: { slug } }),
    prisma.collection.findMany({
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      select: { slug: true, title: true, category: true },
    }),
  ]);

  if (!pkg) notFound();

  const initial: AdminPackageData = {
    slug: pkg.slug,
    title: pkg.title,
    category: toUiCategory(pkg.category),
    collectionSlug: pkg.collectionSlug,
    regionLabel: pkg.regionLabel,
    duration: pkg.duration,
    days: pkg.days,
    ascent: pkg.ascent,
    distance: pkg.distance,
    maxAltitude: pkg.maxAltitude ?? undefined,
    difficulty: pkg.difficulty,
    priceFrom: pkg.priceFrom,
    bestSeason: pkg.bestSeason,
    image: pkg.image,
    badge: pkg.badge ?? undefined,
    summary: pkg.summary,
    highlights: pkg.highlights,
    itinerary: Array.isArray(pkg.itinerary)
      ? (pkg.itinerary as { day: string; title: string; detail: string }[])
      : [],
    included: pkg.included,
    excluded: pkg.excluded,
    published: pkg.published,
  };

  const collectionOptions: CollectionOption[] = cols.map((c) => ({
    slug: c.slug,
    title: c.title,
    category: toUiCategory(c.category),
  }));

  return (
    <>
      <PageHeader title={initial.title} text={`Editing /trips/${initial.slug}`} />
      <PackageForm initial={initial} collections={collectionOptions} />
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
