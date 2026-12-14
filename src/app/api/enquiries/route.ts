import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

async function generateEnquiryCode(): Promise<string> {
  const latest = await prisma.enquiry.findFirst({
    where: { code: { startsWith: "ENQ-" } },
    orderBy: { code: "desc" },
    select: { code: true },
  });

  const lastNum = latest ? Number.parseInt(latest.code.replace("ENQ-", ""), 10) : 1000;
  const nextNum = Number.isFinite(lastNum) && lastNum >= 1000 ? lastNum + 1 : 1001;
  return `ENQ-${nextNum}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      phone?: unknown;
      country?: unknown;
      interests?: unknown;
      trip?: unknown;
      dates?: unknown;
      travellers?: unknown;
      message?: unknown;
      source?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const country = typeof body.country === "string" && body.country.trim() ? body.country.trim() : "Not specified";
    const interests = Array.isArray(body.interests)
      ? body.interests.filter((x): x is string => typeof x === "string" && x.trim().length > 0)
      : [];
    const trip = typeof body.trip === "string" && body.trip.trim() ? body.trip.trim() : null;
    const dates = typeof body.dates === "string" && body.dates.trim() ? body.dates.trim() : null;
    const travellersRaw =
      typeof body.travellers === "number"
        ? body.travellers
        : typeof body.travellers === "string" && body.travellers.trim()
          ? Number.parseInt(body.travellers, 10)
          : null;
    const travellers =
      travellersRaw !== null && Number.isFinite(travellersRaw) && travellersRaw > 0
        ? Math.min(travellersRaw, 100)
        : null;
    const message = typeof body.message === "string" && body.message.trim() ? body.message.trim() : null;
    const source =
      typeof body.source === "string" && body.source.trim() ? body.source.trim() : "Website form";

    if (!name) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!email && !phone) {
      return NextResponse.json(
        { error: "Please provide an email address or phone/WhatsApp number." },
        { status: 400 },
      );
    }

    const code = await generateEnquiryCode();

    const enquiry = await prisma.enquiry.create({
      data: {
        code,
        name,
        email: email || "whatsapp-only@yakshajourneys.local",
        phone: phone || null,
        country,
        interests: interests.length ? interests : ["General Enquiry"],
        trip,
        dates,
        travellers,
        message,
        source,
        status: "new",
      },
      select: {
        id: true,
        code: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ enquiry }, { status: 201 });
  } catch (error) {
    console.error("Create enquiry error:", error);
    return NextResponse.json(
      { error: "Could not submit your enquiry right now. Please try again." },
      { status: 500 },
    );
  }
}
