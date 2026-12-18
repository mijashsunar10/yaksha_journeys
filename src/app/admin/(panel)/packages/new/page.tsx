import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageForm, type CollectionOption } from "@/components/admin/PackageForm";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toUiCategory } from "@/lib/mappers";

export const metadata: Metadata = { title: "New Package" };

async function NewPackageContent() {
  await requireAdminSession();
  const cols = await prisma.collection.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    select: { slug: true, title: true, category: true },
  });

  const collectionOptions: CollectionOption[] = cols.map((c) => ({
    slug: c.slug,
    title: c.title,
    category: toUiCategory(c.category),
  }));

  return <PackageForm collections={collectionOptions} />;
}

export default function NewPackagePage() {
  return (
    <>
      <PageHeader title="New package" text="Add a new trek, tour or Kailash Yatra package." />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
        <NewPackageContent />
      </Suspense>
    </>
  );
}
