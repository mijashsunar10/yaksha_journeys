import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LuPlus } from "react-icons/lu";
import { PackagesTable, type AdminPackageRow } from "@/components/admin/PackagesTable";
import { PageHeader, btnPrimary } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { toUiCategory } from "@/lib/mappers";

export const metadata: Metadata = { title: "Packages" };

async function PackagesData() {
  await requireAdminSession();
  const rows = await prisma.package.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      category: true,
      regionLabel: true,
      duration: true,
      difficulty: true,
      priceFrom: true,
      image: true,
      published: true,
    },
  });

  const initial: AdminPackageRow[] = rows.map((p) => ({
    ...p,
    category: toUiCategory(p.category),
  }));

  return (
    <>
      <PageHeader
        title="Packages"
        text={`${initial.length} trips across Trekking, Nepal Tours and Kailash Yatra.`}
        actions={
          <Link href="/admin/packages/new" className={btnPrimary}>
            <LuPlus /> New package
          </Link>
        }
      />
      <PackagesTable initial={initial} />
    </>
  );
}

export default function AdminPackagesPage() {
  return (
    <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading packages…</div>}>
      <PackagesData />
    </Suspense>
  );
}
