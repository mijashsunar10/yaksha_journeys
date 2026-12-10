import type { Metadata } from "next";
import { EnquiriesTable } from "@/components/admin/EnquiriesTable";
import { PageHeader } from "@/components/admin/ui";
import { enquiries } from "@/data/admin";

export const metadata: Metadata = { title: "Enquiries" };

export default function AdminEnquiriesPage() {
  return (
    <>
      <PageHeader title="Enquiries" text="Trip requests from the website form, WhatsApp, email and phone. Click a row to open it." />
      <EnquiriesTable initial={enquiries} />
    </>
  );
}
