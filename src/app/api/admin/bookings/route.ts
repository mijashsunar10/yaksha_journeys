import { NextResponse } from "next/server";
import { BookingStatus, PaymentStatus } from "@/generated/prisma/client";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

const VALID_BOOKING_STATUSES = new Set<string>(Object.values(BookingStatus));
const VALID_PAYMENT_STATUSES = new Set<string>(Object.values(PaymentStatus));

async function generateBookingCode(): Promise<string> {
  const existing = await prisma.booking.findMany({
    where: { code: { startsWith: "BK-" } },
    select: { code: true },
  });

  let maxNum = 2000;
  for (const row of existing) {
    const num = Number.parseInt(row.code.replace("BK-", ""), 10);
    if (Number.isFinite(num) && num > maxNum) maxNum = num;
  }
  return `BK-${maxNum + 1}`;
}

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;

    const customer = typeof body.customer === "string" ? body.customer.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" && body.phone.trim() ? body.phone.trim() : null;
    const country = typeof body.country === "string" && body.country.trim() ? body.country.trim() : "Not specified";
    const tripSlugInput = typeof body.tripSlug === "string" && body.tripSlug.trim() ? body.tripSlug.trim() : null;
    const tripTitleInput = typeof body.trip === "string" ? body.trip.trim() : "";
    const startDateStr = typeof body.startDate === "string" ? body.startDate.trim() : "";
    const travellers = Math.max(1, Math.min(200, Number.parseInt(String(body.travellers ?? 1), 10) || 1));
    const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;

    if (!customer) {
      return NextResponse.json({ error: "Customer name is required." }, { status: 400 });
    }
    if (!email) {
      return NextResponse.json({ error: "Customer email is required." }, { status: 400 });
    }
    if (!startDateStr) {
      return NextResponse.json({ error: "Start date is required." }, { status: 400 });
    }

    const startDate = new Date(`${startDateStr}T00:00:00Z`);
    if (Number.isNaN(startDate.getTime())) {
      return NextResponse.json({ error: "Invalid start date." }, { status: 400 });
    }

    const pkg = tripSlugInput
      ? await prisma.package.findUnique({ where: { slug: tripSlugInput }, select: { slug: true, title: true, priceFrom: true } })
      : null;

    const trip = pkg?.title || tripTitleInput;
    if (!trip) {
      return NextResponse.json({ error: "Trip is required." }, { status: 400 });
    }

    const parsedTotal = body.total !== undefined && body.total !== "" && body.total !== null ? Number(body.total) : Number.NaN;
    const total = Number.isFinite(parsedTotal) && parsedTotal >= 0
      ? Math.round(parsedTotal)
      : (pkg?.priceFrom ?? 0) * travellers;

    const parsedPaid = body.paid !== undefined && body.paid !== "" && body.paid !== null ? Number(body.paid) : 0;
    const paid = Number.isFinite(parsedPaid) && parsedPaid >= 0 ? Math.round(parsedPaid) : 0;

    const status =
      typeof body.status === "string" && VALID_BOOKING_STATUSES.has(body.status)
        ? (body.status as BookingStatus)
        : BookingStatus.pending;

    const payment =
      typeof body.payment === "string" && VALID_PAYMENT_STATUSES.has(body.payment)
        ? (body.payment as PaymentStatus)
        : paid >= total && total > 0
          ? PaymentStatus.paid
          : paid > 0
            ? PaymentStatus.deposit
            : PaymentStatus.unpaid;

    const code = await generateBookingCode();

    const booking = await prisma.booking.create({
      data: {
        code,
        customer,
        email,
        phone,
        country,
        trip,
        tripSlug: pkg?.slug ?? null,
        startDate,
        travellers,
        total,
        paid,
        status,
        payment,
        notes,
      },
    });

    return NextResponse.json(
      {
        booking: {
          ...booking,
          startDate: booking.startDate.toISOString().slice(0, 10),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create booking error:", error);
    return NextResponse.json({ error: "Could not create booking." }, { status: 500 });
  }
}
