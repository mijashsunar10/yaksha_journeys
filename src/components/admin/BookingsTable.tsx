"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { LuExternalLink, LuPlus, LuSearch, LuX } from "react-icons/lu";
import { EmptyState, Field, StatusBadge, TableWrap, btnPrimary, btnSecondary, inputClass, td, th } from "@/components/admin/ui";
import { formatDate, formatUsd, type Booking, type BookingStatus, type PaymentStatus } from "@/data/admin";
import type { PackageItem } from "@/data/catalog";

const bookingStatuses: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];
const paymentStatuses: PaymentStatus[] = ["unpaid", "deposit", "paid", "refunded"];

type TripOption = Pick<PackageItem, "slug" | "title" | "priceFrom">;

/** Bookings list with a "new booking" form. Local state only. TODO(backend): persist. */
export function BookingsTable({ initial, trips }: { initial: Booking[]; trips: TripOption[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (b) => (filter === "all" || b.status === filter) && (!q || [b.customer, b.email, b.trip, b.id].some((v) => v.toLowerCase().includes(q))),
    );
  }, [items, filter, query]);

  const patch = (id: string, change: Partial<Booking>) => setItems((list) => list.map((b) => (b.id === id ? { ...b, ...change } : b)));

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const trip = trips.find((t) => t.slug === f.get("trip"))!;
    const travellers = Number(f.get("travellers")) || 1;
    const nextId = `BK-${2032 + items.length - initial.length}`;
    setItems((list) => [
      {
        id: nextId,
        customer: String(f.get("customer")),
        email: String(f.get("email")),
        country: String(f.get("country") || "–"),
        trip: trip.title,
        tripSlug: trip.slug,
        startDate: String(f.get("startDate")),
        travellers,
        total: Number(f.get("total")) || trip.priceFrom * travellers,
        paid: 0,
        status: "pending",
        payment: "unpaid",
      },
      ...list,
    ]);
    setAdding(false);
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", ...bookingStatuses] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold capitalize transition ${
                filter === s ? "bg-brand-purple text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand-purple"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <label className="relative block flex-1 lg:w-64">
            <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search bookings…" className={`${inputClass} pl-10`} />
          </label>
          <button type="button" onClick={() => setAdding(true)} className={btnPrimary}>
            <LuPlus /> New
          </button>
        </div>
      </div>

      <TableWrap>
        <thead>
          <tr>
            <th className={th}>Booking</th>
            <th className={th}>Trip</th>
            <th className={th}>Start</th>
            <th className={th}>Pax</th>
            <th className={th}>Paid / Total</th>
            <th className={th}>Payment</th>
            <th className={th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((b) => (
            <tr key={b.id} className="hover:bg-slate-50/60">
              <td className={td}>
                <p className="font-semibold text-slate-800">{b.customer}</p>
                <p className="text-xs text-slate-500">
                  {b.id} · {b.country}
                </p>
              </td>
              <td className={td}>
                <Link href={`/trips/${b.tripSlug}`} target="_blank" className="inline-flex items-center gap-1 hover:text-brand-purple">
                  {b.trip} <LuExternalLink className="text-xs" />
                </Link>
              </td>
              <td className={`${td} whitespace-nowrap`}>{formatDate(b.startDate)}</td>
              <td className={td}>{b.travellers}</td>
              <td className={`${td} whitespace-nowrap`}>
                <span className="font-semibold text-slate-800">{formatUsd(b.paid)}</span>
                <span className="text-slate-400"> / {formatUsd(b.total)}</span>
                <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (b.paid / b.total) * 100)}%` }} />
                </div>
              </td>
              <td className={td}>
                <select
                  value={b.payment}
                  onChange={(e) => patch(b.id, { payment: e.target.value as PaymentStatus })}
                  aria-label="Payment status"
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold capitalize"
                >
                  {paymentStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </td>
              <td className={td}>
                <select
                  value={b.status}
                  onChange={(e) => patch(b.id, { status: e.target.value as BookingStatus })}
                  aria-label="Booking status"
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold capitalize"
                >
                  {bookingStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <div className="mt-1">
                  <StatusBadge status={b.status} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      {shown.length === 0 && <EmptyState text="No bookings match your filters." />}

      {adding && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/40" onClick={() => setAdding(false)} />
          <form onSubmit={add} className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">New booking</h2>
              <button type="button" onClick={() => setAdding(false)} aria-label="Close" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <LuX />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Customer name *">
                <input name="customer" required className={inputClass} />
              </Field>
              <Field label="Email *">
                <input name="email" type="email" required className={inputClass} />
              </Field>
              <Field label="Country">
                <input name="country" className={inputClass} />
              </Field>
              <Field label="Travellers *">
                <input name="travellers" type="number" min={1} defaultValue={1} required className={inputClass} />
              </Field>
              <Field label="Trip *" className="sm:col-span-2">
                <select name="trip" required className={inputClass}>
                  {trips.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.title} (from {formatUsd(t.priceFrom)})
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Start date *">
                <input name="startDate" type="date" required className={inputClass} />
              </Field>
              <Field label="Total (USD)" hint="Leave empty to use price × travellers">
                <input name="total" type="number" min={0} className={inputClass} />
              </Field>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setAdding(false)} className={btnSecondary}>
                Cancel
              </button>
              <button type="submit" className={btnPrimary}>
                Create booking
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
