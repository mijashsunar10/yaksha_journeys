import type { Metadata } from "next";
import { PackageForm } from "@/components/admin/PackageForm";
import { PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "New Package" };

export default function NewPackagePage() {
  return (
    <>
      <PageHeader title="New package" text="Add a new trek, tour or Kailash Yatra package." />
      <PackageForm />
    </>
  );
}
