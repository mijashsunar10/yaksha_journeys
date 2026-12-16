"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FaStar } from "react-icons/fa6";
import { LuPlus, LuTrash2, LuX } from "react-icons/lu";
import { EmptyState, Field, StatusBadge, btnPrimary, btnSecondary, inputClass } from "@/components/admin/ui";

export type AdminReview = {
  id: string;
  code: string;
  name: string;
  from: string;
  trip: string;
  rating: number;
  quote: string;
  published: boolean;
};

export function ReviewsManager({ initial }: { initial: AdminReview[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const toggle = async (r: AdminReview) => {
    const nextPublished = !r.published;
    const prev = items;
    setItems((list) => list.map((x) => (x.id === r.id ? { ...x, published: nextPublished } : x)));
    setBusyId(r.id);

    try {
      const res = await fetch(`/api/admin/reviews/${r.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: nextPublished }),
      });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not update review status. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this review permanently?")) return;
    const prev = items;
    setItems((list) => list.filter((r) => r.id !== id));
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not delete review. Please try again.");
    }
  };

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const f = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/admin/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(f.get("name") || "").trim(),
          from: String(f.get("from") || "").trim(),
          trip: String(f.get("trip") || "").trim(),
          rating: Number(f.get("rating")) || 5,
          quote: String(f.get("quote") || "").trim(),
          published: true,
        }),
      });
      const data = (await res.json()) as { review?: AdminReview; error?: string };
      if (!res.ok || !data.review) {
        setError(data.error || "Could not save review.");
        return;
      }

      setItems((list) => [data.review!, ...list]);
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
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setError("");
            setAdding(true);
          }}
          className={btnPrimary}
        >
          <LuPlus /> Add review
        </button>
      </div>

      {items.length === 0 ? (
        <EmptyState text="No reviews yet. Add your first traveller testimonial." />
      ) : (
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
                  disabled={busyId === r.id}
                  onClick={() => toggle(r)}
                  className="text-xs font-semibold text-brand-purple hover:underline disabled:opacity-50"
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
      )}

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
            {error && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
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
                  <option value="2">2 stars</option>
                  <option value="1">1 star</option>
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
              <button type="submit" disabled={saving} className={btnPrimary}>
                {saving ? "Saving…" : "Save review"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
