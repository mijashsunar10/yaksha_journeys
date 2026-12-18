import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LuArrowRight, LuCalendarCheck, LuDollarSign, LuInbox, LuMountainSnow, LuPlus } from "react-icons/lu";
import { Card, PageHeader, StatCard, StatusBadge, btnPrimary, btnSecondary } from "@/components/admin/ui";
import { formatDate, formatUsd } from "@/data/admin";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Overview" };

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function buildMonthlyRevenue(rows: { startDate: Date; paid: number; status: string }[]) {
  const nonCancelled = rows.filter((b) => b.status !== "cancelled");
  const buckets = new Map<string, { label: string; sortKey: number; value: number }>();

  for (const b of nonCancelled) {
    const y = b.startDate.getUTCFullYear();
    const m = b.startDate.getUTCMonth();
    const key = `${y}-${m}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.value += b.paid;
    } else {
      buckets.set(key, {
        label: `${MONTH_NAMES[m]} ${String(y).slice(-2)}`,
        sortKey: y * 12 + m,
        value: b.paid,
      });
    }
  }

  return [...buckets.values()]
    .sort((a, b) => a.sortKey - b.sortKey)
    .slice(-6);
}

async function OverviewData() {
  await requireAdminSession();
  const [enquiries, bookings, livePackagesCount] = await Promise.all([
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.booking.findMany({ orderBy: { startDate: "asc" } }),
    prisma.package.count({ where: { published: true } }),
  ]);

  const newCount = enquiries.filter((e) => e.status === "new").length;
  const active = bookings.filter((b) => b.status === "confirmed" || b.status === "pending");
  const nonCancelled = bookings.filter((b) => b.status !== "cancelled");
  const revenue = nonCancelled.reduce((s, b) => s + b.paid, 0);
  const outstanding = nonCancelled.reduce((s, b) => s + Math.max(0, b.total - b.paid), 0);
  const upcoming = active.slice(0, 5);
  const monthly = buildMonthlyRevenue(bookings);
  const maxRevenue = Math.max(1, ...monthly.map((m) => m.value));

  const pipeline = (["new", "contacted", "quoted", "booked"] as const).map((s) => ({
    status: s,
    count: enquiries.filter((e) => e.status === s).length,
  }));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="New enquiries" value={String(newCount)} note={`${enquiries.length} total enquiries`} icon={<LuInbox />} />
        <StatCard label="Active bookings" value={String(active.length)} note="Pending or confirmed" icon={<LuCalendarCheck />} tone="blue" />
        <StatCard label="Revenue received" value={formatUsd(revenue)} note={`${formatUsd(outstanding)} still due`} icon={<LuDollarSign />} tone="green" />
        <StatCard label="Live packages" value={String(livePackagesCount)} note="Published across 3 categories" icon={<LuMountainSnow />} tone="gold" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card title="Revenue by departure month">
          {monthly.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">No booking revenue recorded yet.</p>
          ) : (
            <div className="flex h-56 items-end gap-3 sm:gap-5">
              {monthly.map((m) => (
                <div key={m.label} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    {m.value >= 1000 ? `${formatUsd(Math.round(m.value / 100) / 10)}k` : formatUsd(m.value)}
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-brand-purple to-brand-purple-light transition-all hover:opacity-80"
                    style={{ height: `${Math.max(8, (m.value / maxRevenue) * 160)}px` }}
                    title={formatUsd(m.value)}
                  />
                  <span className="text-xs text-slate-500">{m.label}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card title="Enquiry pipeline">
          <ul className="space-y-4">
            {pipeline.map((p) => (
              <li key={p.status}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <StatusBadge status={p.status} />
                  <span className="font-semibold text-slate-700">{p.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-brand-purple"
                    style={{ width: `${enquiries.length > 0 ? (p.count / enquiries.length) * 100 : 0}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card
          title="Latest enquiries"
          action={
            <Link href="/admin/enquiries" className="flex items-center gap-1 text-sm font-semibold text-brand-purple">
              All <LuArrowRight />
            </Link>
          }
        >
          {enquiries.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">No enquiries yet.</p>
          ) : (
            <ul className="-my-2 divide-y divide-slate-100">
              {enquiries.slice(0, 5).map((e) => (
                <li key={e.id} className="flex items-center gap-3 py-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-mist text-sm font-bold text-brand-purple">
                    {e.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{e.name}</p>
                    <p className="truncate text-xs text-slate-500">
                      {e.trip ?? e.interests.join(", ")} · {e.country}
                    </p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={e.status} />
                    <p className="mt-1 text-xs text-slate-400">{formatDate(e.createdAt.toISOString().slice(0, 10))}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card
          title="Upcoming departures"
          action={
            <Link href="/admin/bookings" className="flex items-center gap-1 text-sm font-semibold text-brand-purple">
              All <LuArrowRight />
            </Link>
          }
        >
          {upcoming.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">No upcoming departures.</p>
          ) : (
            <ul className="-my-2 divide-y divide-slate-100">
              {upcoming.map((b) => {
                const formatted = formatDate(b.startDate.toISOString().slice(0, 10));
                const [day, month] = formatted.split(" ");
                return (
                  <li key={b.id} className="flex items-center gap-3 py-3">
                    <span className="w-14 shrink-0 rounded-xl bg-brand-mist py-1.5 text-center">
                      <span className="block text-[0.65rem] font-bold uppercase text-brand-purple">{month}</span>
                      <span className="block text-lg font-bold leading-none text-slate-800">{day}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{b.trip}</p>
                      <p className="truncate text-xs text-slate-500">
                        {b.customer} · {b.travellers} pax
                      </p>
                    </div>
                    <StatusBadge status={b.payment} />
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}

export default function AdminOverviewPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        text="A quick look at enquiries, bookings and revenue."
        actions={
          <>
            <Link href="/admin/enquiries" className={btnSecondary}>
              <LuInbox /> View enquiries
            </Link>
            <Link href="/admin/packages/new" className={btnPrimary}>
              <LuPlus /> New package
            </Link>
          </>
        }
      />

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading overview…
          </div>
        }
      >
        <OverviewData />
      </Suspense>
    </>
  );
}
