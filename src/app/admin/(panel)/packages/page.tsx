import type { Metadata } from "next";
import Link from "next/link";
import { LuPlus } from "react-icons/lu";
import { PackagesTable } from "@/components/admin/PackagesTable";
import { PageHeader, btnPrimary } from "@/components/admin/ui";
import { packages } from "@/data/catalog";

export const metadata: Metadata = { title: "Packages" };

export default function AdminPackagesPage() {
  return (
    <>
      <PageHeader
        title="Packages"
        text={`${packages.length} trips across Trekking, Nepal Tours and Kailash Yatra.`}
        actions={
          <Link href="/admin/packages/new" className={btnPrimary}>
            <LuPlus /> New package
          </Link>
        }
      />
      <PackagesTable initial={packages} />
    </>
  );
}
