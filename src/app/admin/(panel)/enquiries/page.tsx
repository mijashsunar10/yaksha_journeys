import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiriesTable, type AdminEnquiry } from "@/components/admin/EnquiriesTable";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Enquiries" };

async function EnquiriesData() {
  await requireAdminSession();
  const rows = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const initial: AdminEnquiry[] = rows.map((e) => ({
    id: e.id,
    code: e.code,
    name: e.name,
    email: e.email,
    phone: e.phone ?? undefined,
    country: e.country,
    interests: e.interests,
    trip: e.trip ?? undefined,
    dates: e.dates ?? undefined,
    travellers: e.travellers ?? undefined,
    message: e.message ?? undefined,
    notes: e.notes ?? "",
    source: e.source,
    status: e.status,
    createdAt: e.createdAt.toISOString().slice(0, 10),
  }));

  return <EnquiriesTable initial={initial} />;
}

export default function AdminEnquiriesPage() {
  return (
    <>
      <PageHeader title="Enquiries" text="Trip requests from the website form, WhatsApp, email and phone. Click a row to open it." />
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading enquiries…</div>}>
        <EnquiriesData />
      </Suspense>
    </>
  );
}
