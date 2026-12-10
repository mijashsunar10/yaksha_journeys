import type { Metadata } from "next";
import { BookingsTable } from "@/components/admin/BookingsTable";
import { PageHeader } from "@/components/admin/ui";
import { bookings } from "@/data/admin";
import { packages } from "@/data/catalog";

export const metadata: Metadata = { title: "Bookings" };

export default function AdminBookingsPage() {
  const trips = packages.map(({ slug, title, priceFrom }) => ({ slug, title, priceFrom }));
  return (
    <>
      <PageHeader title="Bookings" text="Confirmed trips, departure dates and payments." />
      <BookingsTable initial={bookings} trips={trips} />
    </>
  );
}
