"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LuArrowLeft, LuCheck, LuPlus, LuSave, LuTrash2 } from "react-icons/lu";
import { Card, Field, btnDanger, btnPrimary, btnSecondary, inputClass } from "@/components/admin/ui";
import type { CategoryKey, PackageItem } from "@/data/catalog";

type DayStep = { day: string; title: string; detail: string };

export type CollectionOption = {
  slug: string;
  title: string;
  category: CategoryKey;
};

export type AdminPackageData = {
  slug: string;
  title: string;
  category: CategoryKey;
  collectionSlug: string;
  regionLabel: string;
  duration: string;
  days: number;
  ascent: string;
  distance: string;
  maxAltitude?: string;
  difficulty: PackageItem["difficulty"];
  priceFrom: number;
  bestSeason: string;
  image: string;
  badge?: string;
  summary: string;
  highlights: string[];
  itinerary: DayStep[];
  included: string[];
  excluded: string[];
  published: boolean;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function PackageForm({
  initial,
  collections,
}: {
  initial?: AdminPackageData;
  collections: CollectionOption[];
}) {
  const router = useRouter();
  const defaultCategory: CategoryKey = initial?.category ?? "trekking";
  const defaultCollection =
    initial?.collectionSlug ??
    collections.find((c) => c.category === defaultCategory)?.slug ??
    collections[0]?.slug ??
    "";

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [category, setCategory] = useState<CategoryKey>(defaultCategory);
  const [collectionSlug, setCollectionSlug] = useState(defaultCollection);
  const [published, setPublished] = useState(initial?.published ?? true);
  const [itinerary, setItinerary] = useState<DayStep[]>(
    initial?.itinerary.length ? initial.itinerary : [{ day: "Day 1", title: "Arrival in Kathmandu", detail: "" }],
  );
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const catCollections = collections.filter((c) => c.category === category);

  const onCategoryChange = (next: CategoryKey) => {
    setCategory(next);
    const first = collections.find((c) => c.category === next);
    if (first) setCollectionSlug(first.slug);
  };

  const updateStep = (i: number, patch: Partial<DayStep>) =>
    setItinerary((list) => list.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));

  const addStep = () =>
    setItinerary((list) => [...list, { day: `Day ${list.length + 1}`, title: "", detail: "" }]);

  const removeStep = (i: number) => setItinerary((list) => list.filter((_, idx) => idx !== i));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);

    const f = new FormData(e.currentTarget);
    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      category,
      collectionSlug,
      summary: String(f.get("summary") || "").trim(),
      highlights: String(f.get("highlights") || ""),
      included: String(f.get("included") || ""),
      excluded: String(f.get("excluded") || ""),
      priceFrom: Number(f.get("priceFrom") || 0),
      duration: String(f.get("duration") || "").trim(),
      days: Number(f.get("days") || 1),
      difficulty: String(f.get("difficulty") || "Moderate"),
      regionLabel: String(f.get("regionLabel") || "").trim(),
      maxAltitude: String(f.get("maxAltitude") || "").trim(),
      distance: String(f.get("distance") || "").trim(),
      ascent: String(f.get("ascent") || "").trim(),
      bestSeason: String(f.get("bestSeason") || "").trim(),
      badge: String(f.get("badge") || "").trim(),
      image: String(f.get("image") || "/images/trips/everest.webp").trim(),
      published,
      itinerary,
    };

    try {
      const res = await fetch(
        initial ? `/api/admin/packages/${encodeURIComponent(initial.slug)}` : "/api/admin/packages",
        {
          method: initial ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json()) as { package?: { slug: string }; error?: string };
      if (!res.ok || !data.package) {
        setError(data.error || "Could not save package.");
        return;
      }

      setSaved(true);
      if (!initial || data.package.slug !== initial.slug) {
        router.push(`/admin/packages/${data.package.slug}`);
      }
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!initial) return;
    if (!confirm(`Delete "${initial.title}" permanently?`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(initial.slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed");
      router.push("/admin/packages");
      router.refresh();
    } catch {
      alert("Could not delete package. Please try again.");
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/packages" className={btnSecondary}>
          <LuArrowLeft /> Back to packages
        </Link>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600" role="status">
              <LuCheck /> Saved
            </span>
          )}
          <button type="submit" disabled={saving} className={btnPrimary}>
            <LuSave /> {saving ? "Saving…" : initial ? "Save changes" : "Create package"}
          </button>
        </div>
      </div>

      {error && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <Card title="Basic details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title *" className="sm:col-span-2">
                <input
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!initial) setSlug(slugify(e.target.value));
                  }}
                  placeholder="Everest Base Camp Trek"
                  className={inputClass}
                />
              </Field>
              <Field label="URL slug *" hint="Used at /trips/<slug>" className="sm:col-span-2">
                <input required value={slug} onChange={(e) => setSlug(slugify(e.target.value))} className={inputClass} />
              </Field>
              <Field label="Category *">
                <select value={category} onChange={(e) => onCategoryChange(e.target.value as CategoryKey)} className={inputClass}>
                  <option value="trekking">Trekking</option>
                  <option value="nepal-tours">Nepal Tours</option>
                  <option value="kailash-yatra">Kailash Yatra</option>
                </select>
              </Field>
              <Field label="Collection *">
                <select value={collectionSlug} onChange={(e) => setCollectionSlug(e.target.value)} className={inputClass}>
                  {catCollections.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Summary *" className="sm:col-span-2">
                <textarea name="summary" rows={3} required defaultValue={initial?.summary} className={`${inputClass} resize-none`} />
              </Field>
            </div>
          </Card>

          <Card
            title="Itinerary"
            action={
              <button type="button" onClick={addStep} className={btnSecondary}>
                <LuPlus /> Add day
              </button>
            }
          >
            <div className="space-y-4">
              {itinerary.map((step, i) => (
                <div key={i} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <div className="grid gap-3 sm:grid-cols-[120px_1fr_auto]">
                    <input
                      value={step.day}
                      onChange={(e) => updateStep(i, { day: e.target.value })}
                      placeholder="Day 1"
                      className={inputClass}
                    />
                    <input
                      value={step.title}
                      onChange={(e) => updateStep(i, { title: e.target.value })}
                      placeholder="Step title"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeStep(i)}
                      aria-label="Remove step"
                      className="rounded-xl border border-slate-200 bg-white px-3 text-slate-400 hover:border-rose-200 hover:text-rose-600"
                    >
                      <LuTrash2 />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={step.detail}
                    onChange={(e) => updateStep(i, { detail: e.target.value })}
                    placeholder="Day details…"
                    className={`${inputClass} mt-3 resize-none`}
                  />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Highlights, included & excluded">
            <div className="space-y-4">
              <Field label="Highlights" hint="One item per line">
                <textarea name="highlights" rows={4} defaultValue={initial?.highlights.join("\n")} className={inputClass} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="What's included" hint="One item per line">
                  <textarea name="included" rows={5} defaultValue={initial?.included.join("\n")} className={inputClass} />
                </Field>
                <Field label="Not included" hint="One item per line">
                  <textarea name="excluded" rows={5} defaultValue={initial?.excluded.join("\n")} className={inputClass} />
                </Field>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Visibility">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-brand-purple"
              />
              Published on website
            </label>
          </Card>

          <Card title="Pricing & quick facts">
            <div className="space-y-4">
              <Field label="Price from (USD) *">
                <input name="priceFrom" type="number" min={0} required defaultValue={initial?.priceFrom ?? 990} className={inputClass} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Duration *">
                  <input name="duration" required defaultValue={initial?.duration} placeholder="14 Days" className={inputClass} />
                </Field>
                <Field label="Days *">
                  <input name="days" type="number" min={1} required defaultValue={initial?.days ?? 10} className={inputClass} />
                </Field>
              </div>
              <Field label="Difficulty *">
                <select name="difficulty" defaultValue={initial?.difficulty ?? "Moderate"} className={inputClass}>
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Challenging</option>
                </select>
              </Field>
              <Field label="Region label *">
                <input name="regionLabel" required defaultValue={initial?.regionLabel} placeholder="Everest Region" className={inputClass} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Max altitude">
                  <input name="maxAltitude" defaultValue={initial?.maxAltitude} placeholder="5,545 m" className={inputClass} />
                </Field>
                <Field label="Distance">
                  <input name="distance" defaultValue={initial?.distance} placeholder="130 km" className={inputClass} />
                </Field>
              </div>
              <Field label="Ascent">
                <input name="ascent" defaultValue={initial?.ascent} placeholder="3,500 m" className={inputClass} />
              </Field>
              <Field label="Best season *">
                <input name="bestSeason" required defaultValue={initial?.bestSeason} placeholder="Mar–May, Sep–Nov" className={inputClass} />
              </Field>
              <Field label="Badge (optional)">
                <input name="badge" defaultValue={initial?.badge} placeholder="Most Popular" className={inputClass} />
              </Field>
            </div>
          </Card>

          <Card title="Cover image">
            <Field label="Image path or URL *">
              <input name="image" required defaultValue={initial?.image ?? "/images/trips/everest.webp"} className={inputClass} />
            </Field>
          </Card>

          {initial && (
            <Card title="Danger zone">
              <p className="mb-3 text-xs text-slate-500">Remove this package permanently from the database.</p>
              <button type="button" disabled={deleting} onClick={remove} className={`${btnDanger} w-full`}>
                <LuTrash2 /> {deleting ? "Deleting…" : "Delete package"}
              </button>
            </Card>
          )}
        </div>
      </div>
    </form>
  );
}
