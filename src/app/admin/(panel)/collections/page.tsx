import type { Metadata } from "next";
import { CollectionsManager } from "@/components/admin/CollectionsManager";
import { PageHeader } from "@/components/admin/ui";
import { collections, getPackagesByCollection } from "@/data/catalog";

export const metadata: Metadata = { title: "Collections" };

export default function AdminCollectionsPage() {
  const rows = collections.map((c) => ({ ...c, count: getPackagesByCollection(c.slug).length }));
  return (
    <>
      <PageHeader title="Collections" text="Regions and trip groupings shown in the navbar and category pages." />
      <CollectionsManager initial={rows} />
    </>
  );
}
