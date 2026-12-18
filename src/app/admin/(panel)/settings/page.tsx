import type { Metadata } from "next";
import { Suspense } from "react";
import { SettingsForm, type AdminSiteSettings } from "@/components/admin/SettingsForm";
import { PageHeader } from "@/components/admin/ui";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Settings" };

async function SettingsData() {
  await requireAdminSession();
  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });

  const initial: AdminSiteSettings = row
    ? {
        name: row.name,
        tagline: row.tagline,
        phone: row.phone,
        whatsapp: row.whatsapp,
        email: row.email,
        address: row.address,
        hours: row.hours,
        facebookUrl: row.facebookUrl,
        instagramUrl: row.instagramUrl,
        youtubeUrl: row.youtubeUrl,
        tiktokUrl: row.tiktokUrl,
      }
    : {
        name: site.name,
        tagline: site.tagline,
        phone: site.phone,
        whatsapp: site.whatsapp,
        email: site.email,
        address: site.address,
        hours: site.hours,
        facebookUrl: site.socials.facebook === "#" ? "" : site.socials.facebook,
        instagramUrl: site.socials.instagram === "#" ? "" : site.socials.instagram,
        youtubeUrl: site.socials.youtube === "#" ? "" : site.socials.youtube,
        tiktokUrl: "",
      };

  return <SettingsForm initial={initial} />;
}

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader title="Settings" text="Contact details, WhatsApp number and social links displayed across the site." />
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading settings…</div>}>
        <SettingsData />
      </Suspense>
    </>
  );
}
