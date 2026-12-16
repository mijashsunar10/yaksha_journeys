"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { LuExternalLink, LuPlus, LuSearch, LuTrash2, LuX } from "react-icons/lu";
import { EmptyState, Field, StatusBadge, TableWrap, btnPrimary, btnSecondary, inputClass, td, th } from "@/components/admin/ui";
import { formatDate, formatUsd, type BookingStatus, type PaymentStatus } from "@/data/admin";

const bookingStatuses: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];
const paymentStatuses: PaymentStatus[] = ["unpaid", "deposit", "paid", "refunded"];

export type AdminBooking = {
  id: string;
  code: string;
  customer: string;
  email: string;
  phone?: string;
  country: string;
  trip: string;
  tripSlug?: string;
  startDate: string;
  travellers: number;
  total: number;
  paid: number;
  status: BookingStatus;
  payment: PaymentStatus;
  notes: string;
};

type TripOption = { slug: string; title: string; priceFrom: number };

export function BookingsTable({ initial, trips }: { initial: AdminBooking[]; trips: TripOption[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (b) =>
        (filter === "all" || b.status === filter) &&
        (!q || [b.customer, b.email, b.trip, b.code, b.country].some((v) => v.toLowerCase().includes(q))),
    );
  }, [items, filter, query]);

  const patch = async (id: string, change: Partial<Pick<AdminBooking, "status" | "payment" | "paid">>) => {
    const prev = items;
    setItems((list) => list.map((b) => (b.id === id ? { ...b, ...change } : b)));
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(change),
      });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not update booking. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (b: AdminBooking) => {
    if (!confirm(`Delete booking ${b.code} (${b.customer})?`)) return;
    const prev = items;
    setItems((list) => list.filter((x) => x.id !== b.id));
    try {
      const res = await fetch(`/api/admin/bookings/${b.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not delete booking. Please try again.");
    }
  };

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const tripSlug = String(f.get("trip") || "");
    const trip = trips.find((t) => t.slug === tripSlug);
    const travellers = Number(f.get("travellers")) || 1;
    const totalRaw = String(f.get("total") || "").trim();
    const paidRaw = String(f.get("paid") || "").trim();

    try {
      const res = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: String(f.get("customer") || ""),
          email: String(f.get("email") || ""),
          phone: String(f.get("phone") || ""),
          country: String(f.get("country") || ""),
          tripSlug: trip?.slug ?? null,
          trip: trip?.title ?? String(f.get("trip") || ""),
          startDate: String(f.get("startDate") || ""),
          travellers,
          total: totalRaw ? Number(totalRaw) : undefined,
          paid: paidRaw ? Number(paidRaw) : 0,
        }),
      });
      const data = (await res.json()) as { booking?: AdminBooking; error?: string };
      if (!res.ok || !data.booking) {
        setError(data.error || "Could not create booking.");
        return;
      }

      setItems((list) => [
        {
          ...data.booking!,
          phone: data.booking!.phone ?? undefined,
          tripSlug: data.booking!.tripSlug ?? undefined,
          notes: data.booking!.notes ?? "",
        },
        ...list,
      ]);
      setAdding(false);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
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
          <button
            type="button"
            onClick={() => {
              setError("");
              setAdding(true);
            }}
            className={btnPrimary}
          >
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
            <th className={`${th} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((b) => (
            <tr key={b.id} className="hover:bg-slate-50/60">
              <td className={td}>
                <p className="font-semibold text-slate-800">{b.customer}</p>
                <p className="text-xs text-slate-500">
                  {b.code} · {b.country}
                </p>
              </td>
              <td className={td}>
                {b.tripSlug ? (
                  <Link href={`/trips/${b.tripSlug}`} target="_blank" className="inline-flex items-center gap-1 hover:text-brand-purple">
                    {b.trip} <LuExternalLink className="text-xs" />
                  </Link>
                ) : (
                  <span>{b.trip}</span>
                )}
              </td>
              <td className={`${td} whitespace-nowrap`}>{formatDate(b.startDate)}</td>
              <td className={td}>{b.travellers}</td>
              <td className={`${td} whitespace-nowrap`}>
                <span className="font-semibold text-slate-800">{formatUsd(b.paid)}</span>
                <span className="text-slate-400"> / {formatUsd(b.total)}</span>
                <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${b.total > 0 ? Math.min(100, (b.paid / b.total) * 100) : 0}%` }}
                  />
                </div>
              </td>
              <td className={td}>
                <select
                  value={b.payment}
                  disabled={busyId === b.id}
                  onChange={(e) => {
                    const nextPayment = e.target.value as PaymentStatus;
                    const nextPaid = nextPayment === "paid" ? b.total : nextPayment === "unpaid" ? 0 : b.paid;
                    patch(b.id, { payment: nextPayment, paid: nextPaid });
                  }}
                  aria-label="Payment status"
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold capitalize disabled:opacity-50"
                >
                  {paymentStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </td>
              <td className={td}>
                <select
                  value={b.status}
                  disabled={busyId === b.id}
                  onChange={(e) => patch(b.id, { status: e.target.value as BookingStatus })}
                  aria-label="Booking status"
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold capitalize disabled:opacity-50"
                >
                  {bookingStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <div className="mt-1">
                  <StatusBadge status={b.status} />
                </div>
              </td>
              <td className={`${td} text-right`}>
                <button
                  type="button"
                  onClick={() => remove(b)}
                  title="Delete booking"
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <LuTrash2 />
                </button>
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
            {error && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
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
              <Field label="Paid so far (USD)" className="sm:col-span-2">
                <input name="paid" type="number" min={0} defaultValue={0} className={inputClass} />
              </Field>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setAdding(false)} className={btnSecondary}>
                Cancel
              </button>
              <button type="submit" disabled={saving} className={btnPrimary}>
                {saving ? "Creating…" : "Create booking"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
