import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";
import { site } from "@/lib/site";

function defaultSettings() {
  return {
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
    tiktokUrl: site.socials.tiktok === "#" ? "" : site.socials.tiktok,
  };
}

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return NextResponse.json({ settings: row ?? defaultSettings() });
}

export async function PUT(request: Request) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const tagline = typeof body.tagline === "string" ? body.tagline.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.replace(/[^\d]/g, "") : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const hours = typeof body.hours === "string" ? body.hours.trim() : "";
    const facebookUrl = typeof body.facebookUrl === "string" ? body.facebookUrl.trim() : "";
    const instagramUrl = typeof body.instagramUrl === "string" ? body.instagramUrl.trim() : "";
    const youtubeUrl = typeof body.youtubeUrl === "string" ? body.youtubeUrl.trim() : "";
    const tiktokUrl = typeof body.tiktokUrl === "string" ? body.tiktokUrl.trim() : "";

    if (!name || !email) {
      return NextResponse.json({ error: "Company name and email are required." }, { status: 400 });
    }

    const settings = await prisma.siteSettings.upsert({
      where: { id: 1 },
      update: {
        name,
        tagline,
        phone,
        whatsapp,
        email,
        address,
        hours,
        facebookUrl,
        instagramUrl,
        youtubeUrl,
        tiktokUrl,
      },
      create: {
        id: 1,
        name,
        tagline,
        phone,
        whatsapp,
        email,
        address,
        hours,
        facebookUrl,
        instagramUrl,
        youtubeUrl,
        tiktokUrl,
      },
    });
    revalidatePublic("settings");

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Update settings error:", error);
    return NextResponse.json({ error: "Could not save settings." }, { status: 500 });
  }
}
