import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionsManager, type AdminCollectionRow } from "@/components/admin/CollectionsManager";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toUiCategory } from "@/lib/mappers";

export const metadata: Metadata = { title: "Collections" };

async function CollectionsData() {
  await requireAdminSession();
  const rows = await prisma.collection.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { packages: true } } },
  });

  const initial: AdminCollectionRow[] = rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    category: toUiCategory(c.category),
    title: c.title,
    sectionHeading: c.sectionHeading,
    subtitle: c.subtitle,
    description: c.description,
    heroImage: c.heroImage,
    count: c._count.packages,
  }));

  return <CollectionsManager initial={initial} />;
}

export default function AdminCollectionsPage() {
  return (
    <>
      <PageHeader title="Collections" text="Regions and trip groupings shown in the navbar and category pages." />
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading collections…</div>}>
        <CollectionsData />
      </Suspense>
    </>
  );
}
