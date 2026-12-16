"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { LuExternalLink, LuPencil, LuSearch, LuTrash2 } from "react-icons/lu";
import { EmptyState, StatusBadge, TableWrap, inputClass, td, th } from "@/components/admin/ui";
import { formatUsd } from "@/data/admin";
import type { CategoryKey, PackageItem } from "@/data/catalog";

export type AdminPackageRow = {
  id: string;
  slug: string;
  title: string;
  category: CategoryKey;
  regionLabel: string;
  duration: string;
  difficulty: PackageItem["difficulty"];
  priceFrom: number;
  image: string;
  published: boolean;
};

const categories: { key: "all" | CategoryKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "trekking", label: "Trekking" },
  { key: "nepal-tours", label: "Nepal Tours" },
  { key: "kailash-yatra", label: "Kailash Yatra" },
];

export function PackagesTable({ initial }: { initial: AdminPackageRow[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [cat, setCat] = useState<"all" | CategoryKey>("all");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || [p.title, p.regionLabel, p.slug, p.difficulty].some((v) => v.toLowerCase().includes(q))),
    );
  }, [items, cat, query]);

  const remove = async (slug: string, title: string) => {
    if (!confirm(`Delete "${title}" permanently?`)) return;
    const prev = items;
    setItems((list) => list.filter((p) => p.slug !== slug));
    try {
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(slug)}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not delete package. Please try again.");
    }
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const count = c.key === "all" ? items.length : items.filter((p) => p.category === c.key).length;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setCat(c.key)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  cat === c.key ? "bg-brand-purple text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand-purple"
                }`}
              >
                {c.label} <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <label className="relative block lg:w-72">
          <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search packages…" className={`${inputClass} pl-10`} />
        </label>
      </div>

      <TableWrap>
        <thead>
          <tr>
            <th className={th}>Package</th>
            <th className={th}>Region</th>
            <th className={th}>Duration</th>
            <th className={th}>Difficulty</th>
            <th className={th}>Price</th>
            <th className={th}>Status</th>
            <th className={`${th} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50/60">
              <td className={td}>
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <Link href={`/admin/packages/${p.slug}`} className="font-semibold text-slate-800 hover:text-brand-purple">
                      {p.title}
                    </Link>
                    <p className="truncate text-xs text-slate-400">/{p.slug}</p>
                  </div>
                </div>
              </td>
              <td className={td}>{p.regionLabel}</td>
              <td className={`${td} whitespace-nowrap`}>{p.duration}</td>
              <td className={td}>
                <span className="rounded-full bg-brand-mist px-2.5 py-0.5 text-xs font-semibold text-brand-purple">
                  {p.difficulty}
                </span>
              </td>
              <td className={`${td} whitespace-nowrap font-semibold text-slate-800`}>{formatUsd(p.priceFrom)}</td>
              <td className={td}>
                <StatusBadge status={p.published ? "published" : "draft"} />
              </td>
              <td className={`${td} whitespace-nowrap text-right`}>
                <div className="inline-flex items-center gap-1">
                  <Link
                    href={`/trips/${p.slug}`}
                    target="_blank"
                    title="View on site"
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <LuExternalLink />
                  </Link>
                  <Link
                    href={`/admin/packages/${p.slug}`}
                    title="Edit"
                    className="rounded-lg p-2 text-slate-400 hover:bg-brand-mist hover:text-brand-purple"
                  >
                    <LuPencil />
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(p.slug, p.title)}
                    title="Delete"
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <LuTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      {shown.length === 0 && <EmptyState text="No packages match your filters." />}
    </>
  );
}
