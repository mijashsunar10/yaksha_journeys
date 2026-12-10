"use client";

import { useState, type FormEvent } from "react";
import { FaStar } from "react-icons/fa6";
import { LuPlus, LuTrash2, LuX } from "react-icons/lu";
import { Field, StatusBadge, btnPrimary, btnSecondary, inputClass } from "@/components/admin/ui";
import type { Review } from "@/data/admin";

/** Manage traveller testimonials. Local state only until backend is added. */
export function ReviewsManager({ initial }: { initial: Review[] }) {
  const [items, setItems] = useState(initial);
  const [adding, setAdding] = useState(false);

  const toggle = (id: string) =>
    setItems((list) => list.map((r) => (r.id === id ? { ...r, published: !r.published } : r)));

  const remove = (id: string) => {
    if (!confirm("Delete this review?")) return;
    setItems((list) => list.filter((r) => r.id !== id));
  };

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setItems((list) => [
      {
        id: `RV-${list.length + 1}`,
        name: String(f.get("name")),
        from: String(f.get("from")),
        trip: String(f.get("trip")),
        rating: Number(f.get("rating")) || 5,
        quote: String(f.get("quote")),
        published: true,
      },
      ...list,
    ]);
    setAdding(false);
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => setAdding(true)} className={btnPrimary}>
          <LuPlus /> Add review
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((r) => (
          <article key={r.id} className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-bold text-slate-900">{r.name}</p>
                <p className="text-xs text-slate-500">
                  {r.from} · {r.trip}
                </p>
              </div>
              <StatusBadge status={r.published ? "published" : "draft"} />
            </div>
            <div className="mt-3 flex gap-1 text-sm text-brand-gold-light" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }, (_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{r.quote}&rdquo;</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => toggle(r.id)}
                className="text-xs font-semibold text-brand-purple hover:underline"
              >
                {r.published ? "Unpublish" : "Publish to homepage"}
              </button>
              <button
                type="button"
                onClick={() => remove(r.id)}
                aria-label="Delete review"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <LuTrash2 />
              </button>
            </div>
          </article>
        ))}
      </div>

      {adding && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/40" onClick={() => setAdding(false)} />
          <form onSubmit={add} className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Add traveller review</h2>
              <button type="button" onClick={() => setAdding(false)} aria-label="Close" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <LuX />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name *">
                <input name="name" required placeholder="Sarah M." className={inputClass} />
              </Field>
              <Field label="Country *">
                <input name="from" required placeholder="United Kingdom" className={inputClass} />
              </Field>
              <Field label="Trip *">
                <input name="trip" required placeholder="Everest Base Camp Trek" className={inputClass} />
              </Field>
              <Field label="Rating *">
                <select name="rating" defaultValue="5" className={inputClass}>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                </select>
              </Field>
              <Field label="Quote *" className="sm:col-span-2">
                <textarea name="quote" rows={3} required className={`${inputClass} resize-none`} />
              </Field>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setAdding(false)} className={btnSecondary}>
                Cancel
              </button>
              <button type="submit" className={btnPrimary}>
                Save review
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
