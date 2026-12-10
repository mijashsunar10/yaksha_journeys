import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight, LuCalendarCheck, LuDollarSign, LuInbox, LuMountainSnow, LuPlus } from "react-icons/lu";
import { Card, PageHeader, StatCard, StatusBadge, btnPrimary, btnSecondary } from "@/components/admin/ui";
import { bookings, enquiries, formatDate, formatUsd, monthlyRevenue } from "@/data/admin";
import { packages } from "@/data/catalog";

export const metadata: Metadata = { title: "Overview" };

export default function AdminOverviewPage() {
  const newCount = enquiries.filter((e) => e.status === "new").length;
  const active = bookings.filter((b) => b.status === "confirmed" || b.status === "pending");
  const revenue = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.paid, 0);
  const outstanding = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + (b.total - b.paid), 0);
  const max = Math.max(...monthlyRevenue.map((m) => m.value));
  const upcoming = [...active].sort((a, b) => a.startDate.localeCompare(b.startDate));

  // Pipeline counts for the funnel
  const pipeline = (["new", "contacted", "quoted", "booked"] as const).map((s) => ({
    status: s,
    count: enquiries.filter((e) => e.status === s).length,
  }));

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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="New enquiries" value={String(newCount)} note={`${enquiries.length} total this month`} icon={<LuInbox />} />
        <StatCard label="Active bookings" value={String(active.length)} note="Pending or confirmed" icon={<LuCalendarCheck />} tone="blue" />
        <StatCard label="Revenue received" value={formatUsd(revenue)} note={`${formatUsd(outstanding)} still due`} icon={<LuDollarSign />} tone="green" />
        <StatCard label="Live packages" value={String(packages.length)} note="Across 3 categories" icon={<LuMountainSnow />} tone="gold" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card title="Revenue, last 6 months">
          <div className="flex h-56 items-end gap-3 sm:gap-5">
            {monthlyRevenue.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">{formatUsd(m.value / 1000)}k</span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-brand-purple to-brand-purple-light transition-all hover:opacity-80"
                  style={{ height: `${(m.value / max) * 160}px` }}
                  title={formatUsd(m.value)}
                />
                <span className="text-xs text-slate-500">{m.month}</span>
              </div>
            ))}
          </div>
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
                  <div className="h-full rounded-full bg-brand-purple" style={{ width: `${(p.count / enquiries.length) * 100}%` }} />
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
                  <p className="mt-1 text-xs text-slate-400">{formatDate(e.createdAt)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Upcoming departures"
          action={
            <Link href="/admin/bookings" className="flex items-center gap-1 text-sm font-semibold text-brand-purple">
              All <LuArrowRight />
            </Link>
          }
        >
          <ul className="-my-2 divide-y divide-slate-100">
            {upcoming.map((b) => (
              <li key={b.id} className="flex items-center gap-3 py-3">
                <span className="w-14 shrink-0 rounded-xl bg-brand-mist py-1.5 text-center">
                  <span className="block text-[0.65rem] font-bold uppercase text-brand-purple">{formatDate(b.startDate).split(" ")[1]}</span>
                  <span className="block text-lg font-bold leading-none text-slate-800">{formatDate(b.startDate).split(" ")[0]}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">{b.trip}</p>
                  <p className="truncate text-xs text-slate-500">
                    {b.customer} · {b.travellers} pax
                  </p>
                </div>
                <StatusBadge status={b.payment} />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
