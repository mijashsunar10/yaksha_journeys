"use client";

import { useState, type FormEvent } from "react";
import { LuCheck, LuSave } from "react-icons/lu";
import { Card, Field, btnPrimary, inputClass } from "@/components/admin/ui";
import { site } from "@/lib/site";

/** Site contact & social settings. Demo save only. TODO(backend): store in DB. */
export function SettingsForm() {
  const [saved, setSaved] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-6">
      <Card title="Company & contact">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company name">
            <input defaultValue={site.name} className={inputClass} />
          </Field>
          <Field label="Tagline">
            <input defaultValue={site.tagline} className={inputClass} />
          </Field>
          <Field label="Phone">
            <input defaultValue={site.phone} className={inputClass} />
          </Field>
          <Field label="WhatsApp (digits only, with country code)">
            <input defaultValue={site.whatsapp} className={inputClass} />
          </Field>
          <Field label="Email">
            <input type="email" defaultValue={site.email} className={inputClass} />
          </Field>
          <Field label="Office hours">
            <input defaultValue={site.hours} className={inputClass} />
          </Field>
          <Field label="Office address" className="sm:col-span-2">
            <input defaultValue={site.address} className={inputClass} />
          </Field>
        </div>
      </Card>

      <Card title="Social links">
        <div className="space-y-4">
          <Field label="Facebook URL">
            <input defaultValue={site.socials.facebook === "#" ? "" : site.socials.facebook} placeholder="https://facebook.com/..." className={inputClass} />
          </Field>
          <Field label="Instagram URL">
            <input defaultValue={site.socials.instagram === "#" ? "" : site.socials.instagram} placeholder="https://instagram.com/..." className={inputClass} />
          </Field>
          <Field label="YouTube URL">
            <input defaultValue={site.socials.youtube === "#" ? "" : site.socials.youtube} placeholder="https://youtube.com/..." className={inputClass} />
          </Field>
        </div>
      </Card>

      <div className="flex items-center gap-4">
        <button type="submit" className={btnPrimary}>
          <LuSave /> Save settings
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600" role="status">
            <LuCheck /> Saved (demo)
          </span>
        )}
      </div>
    </form>
  );
}
