import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingsTable, type AdminBooking } from "@/components/admin/BookingsTable";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Bookings" };

async function BookingsData() {
  await requireAdminSession();
  const [rows, pkgs] = await Promise.all([
    prisma.booking.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.package.findMany({
      orderBy: { title: "asc" },
      select: { slug: true, title: true, priceFrom: true },
    }),
  ]);

  const initial: AdminBooking[] = rows.map((b) => ({
    id: b.id,
    code: b.code,
    customer: b.customer,
    email: b.email,
    phone: b.phone ?? undefined,
    country: b.country,
    trip: b.trip,
    tripSlug: b.tripSlug ?? undefined,
    startDate: b.startDate.toISOString().slice(0, 10),
    travellers: b.travellers,
    total: b.total,
    paid: b.paid,
    status: b.status,
    payment: b.payment,
    notes: b.notes ?? "",
  }));

  return <BookingsTable initial={initial} trips={pkgs} />;
}

export default function AdminBookingsPage() {
  return (
    <>
      <PageHeader title="Bookings" text="Confirmed trips, departure dates and payments." />
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading bookings…</div>}>
        <BookingsData />
      </Suspense>
    </>
  );
}
