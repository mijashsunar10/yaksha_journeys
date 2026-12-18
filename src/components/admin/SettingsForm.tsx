"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LuCheck, LuSave } from "react-icons/lu";
import { Card, Field, btnPrimary, inputClass } from "@/components/admin/ui";

export type AdminSiteSettings = {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
};

export function SettingsForm({ initial }: { initial: AdminSiteSettings }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");

    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get("name") || "").trim(),
      tagline: String(f.get("tagline") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      whatsapp: String(f.get("whatsapp") || "").trim(),
      email: String(f.get("email") || "").trim(),
      hours: String(f.get("hours") || "").trim(),
      address: String(f.get("address") || "").trim(),
      facebookUrl: String(f.get("facebookUrl") || "").trim(),
      instagramUrl: String(f.get("instagramUrl") || "").trim(),
      youtubeUrl: String(f.get("youtubeUrl") || "").trim(),
      tiktokUrl: String(f.get("tiktokUrl") || "").trim(),
    };

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not save settings.");
        return;
      }
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-6">
      {error && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <Card title="Company & contact">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company name *">
            <input name="name" required defaultValue={initial.name} className={inputClass} />
          </Field>
          <Field label="Tagline">
            <input name="tagline" defaultValue={initial.tagline} className={inputClass} />
          </Field>
          <Field label="Phone">
            <input name="phone" defaultValue={initial.phone} className={inputClass} />
          </Field>
          <Field label="WhatsApp (digits only, with country code)">
            <input name="whatsapp" defaultValue={initial.whatsapp} className={inputClass} />
          </Field>
          <Field label="Email *">
            <input name="email" type="email" required defaultValue={initial.email} className={inputClass} />
          </Field>
          <Field label="Office hours">
            <input name="hours" defaultValue={initial.hours} className={inputClass} />
          </Field>
          <Field label="Office address" className="sm:col-span-2">
            <input name="address" defaultValue={initial.address} className={inputClass} />
          </Field>
        </div>
      </Card>

      <Card title="Social links">
        <div className="space-y-4">
          <Field label="Facebook URL">
            <input name="facebookUrl" defaultValue={initial.facebookUrl} placeholder="https://facebook.com/..." className={inputClass} />
          </Field>
          <Field label="Instagram URL">
            <input name="instagramUrl" defaultValue={initial.instagramUrl} placeholder="https://instagram.com/..." className={inputClass} />
          </Field>
          <Field label="YouTube URL">
            <input name="youtubeUrl" defaultValue={initial.youtubeUrl} placeholder="https://youtube.com/..." className={inputClass} />
          </Field>
          <Field label="TikTok URL">
            <input name="tiktokUrl" defaultValue={initial.tiktokUrl} placeholder="https://www.tiktok.com/@..." className={inputClass} />
          </Field>
        </div>
      </Card>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className={btnPrimary}>
          <LuSave /> {saving ? "Saving…" : "Save settings"}
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600" role="status">
            <LuCheck /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
