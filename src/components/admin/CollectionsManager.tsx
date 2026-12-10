"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LuExternalLink, LuPencil, LuPlus, LuTrash2, LuX } from "react-icons/lu";
import { Field, btnPrimary, btnSecondary, inputClass } from "@/components/admin/ui";
import type { CategoryKey, CollectionMeta } from "@/data/catalog";

type CollectionRow = CollectionMeta & { count: number };

const catLabels: Record<CategoryKey, string> = {
  trekking: "Trekking",
  "nepal-tours": "Nepal Tours",
  "kailash-yatra": "Kailash Yatra",
};

/** Manage trip regions / collections. Local state only until backend is added. */
export function CollectionsManager({ initial }: { initial: CollectionRow[] }) {
  const [items, setItems] = useState(initial);
  const [editing, setEditing] = useState<CollectionRow | "new" | null>(null);

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: CollectionRow = {
      slug: String(f.get("slug")).trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
      category: f.get("category") as CategoryKey,
      title: String(f.get("title")),
      sectionHeading: String(f.get("title")).toUpperCase(),
      subtitle: String(f.get("subtitle")),
      description: String(f.get("description")),
      heroImage: String(f.get("heroImage") || "/images/trips/prayerflags.webp"),
      count: editing && editing !== "new" ? editing.count : 0,
    };
    setItems((list) =>
      editing && editing !== "new"
        ? list.map((c) => (c.slug === editing.slug && c.category === editing.category ? next : c))
        : [next, ...list],
    );
    setEditing(null);
  };

  const remove = (c: CollectionRow) => {
    if (!confirm(`Delete collection "${c.title}"?`)) return;
    setItems((list) => list.filter((x) => !(x.slug === c.slug && x.category === c.category)));
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => setEditing("new")} className={btnPrimary}>
          <LuPlus /> New collection
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((c) => (
          <article key={`${c.category}-${c.slug}`} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="relative h-32 bg-brand-ink">
              <Image src={c.heroImage} alt="" fill sizes="400px" className="object-cover opacity-70" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-brand-purple">
                {catLabels[c.category]}
              </span>
              <span className="absolute right-3 top-3 rounded-full bg-brand-ink/80 px-2.5 py-0.5 text-xs font-semibold text-white">
                {c.count} trips
              </span>
            </div>
            <div className="p-4">
              <h2 className="font-bold text-slate-900">{c.title}</h2>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">{c.subtitle}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <Link
                  href={`/${c.category}/${c.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-brand-purple"
                >
                  /{c.category}/{c.slug} <LuExternalLink />
                </Link>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setEditing(c)}
                    aria-label="Edit"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-brand-mist hover:text-brand-purple"
                  >
                    <LuPencil />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(c)}
                    aria-label="Delete"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <LuTrash2 />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/40" onClick={() => setEditing(null)} />
          <form onSubmit={save} className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing === "new" ? "New collection" : `Edit ${editing.title}`}
              </h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <LuX />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title *" className="sm:col-span-2">
                <input name="title" required defaultValue={editing === "new" ? "" : editing.title} className={inputClass} />
              </Field>
              <Field label="Slug *">
                <input name="slug" required defaultValue={editing === "new" ? "" : editing.slug} placeholder="annapurna" className={inputClass} />
              </Field>
              <Field label="Category *">
                <select name="category" defaultValue={editing === "new" ? "trekking" : editing.category} className={inputClass}>
                  <option value="trekking">Trekking</option>
                  <option value="nepal-tours">Nepal Tours</option>
                  <option value="kailash-yatra">Kailash Yatra</option>
                </select>
              </Field>
              <Field label="Subtitle *" className="sm:col-span-2">
                <input name="subtitle" required defaultValue={editing === "new" ? "" : editing.subtitle} className={inputClass} />
              </Field>
              <Field label="Description" className="sm:col-span-2">
                <textarea name="description" rows={3} defaultValue={editing === "new" ? "" : editing.description} className={`${inputClass} resize-none`} />
              </Field>
              <Field label="Hero image" className="sm:col-span-2">
                <input name="heroImage" defaultValue={editing === "new" ? "/images/trips/prayerflags.webp" : editing.heroImage} className={inputClass} />
              </Field>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>
                Cancel
              </button>
              <button type="submit" className={btnPrimary}>
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
