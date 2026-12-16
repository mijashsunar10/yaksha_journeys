import { NextResponse } from "next/server";
import { BookingStatus, PaymentStatus } from "@/generated/prisma/client";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

const VALID_BOOKING_STATUSES = new Set<string>(Object.values(BookingStatus));
const VALID_PAYMENT_STATUSES = new Set<string>(Object.values(PaymentStatus));

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const data: {
      status?: BookingStatus;
      payment?: PaymentStatus;
      paid?: number;
      total?: number;
      travellers?: number;
      startDate?: Date;
      notes?: string | null;
    } = {};

    if (body.status !== undefined) {
      if (typeof body.status !== "string" || !VALID_BOOKING_STATUSES.has(body.status)) {
        return NextResponse.json({ error: "Invalid booking status." }, { status: 400 });
      }
      data.status = body.status as BookingStatus;
    }

    if (body.payment !== undefined) {
      if (typeof body.payment !== "string" || !VALID_PAYMENT_STATUSES.has(body.payment)) {
        return NextResponse.json({ error: "Invalid payment status." }, { status: 400 });
      }
      data.payment = body.payment as PaymentStatus;
    }

    if (body.paid !== undefined) {
      const paid = Number(body.paid);
      if (!Number.isFinite(paid) || paid < 0) {
        return NextResponse.json({ error: "Invalid paid amount." }, { status: 400 });
      }
      data.paid = Math.round(paid);
    }

    if (body.total !== undefined) {
      const total = Number(body.total);
      if (!Number.isFinite(total) || total < 0) {
        return NextResponse.json({ error: "Invalid total amount." }, { status: 400 });
      }
      data.total = Math.round(total);
    }

    if (body.travellers !== undefined) {
      const travellers = Number.parseInt(String(body.travellers), 10);
      if (!Number.isFinite(travellers) || travellers < 1) {
        return NextResponse.json({ error: "Invalid travellers count." }, { status: 400 });
      }
      data.travellers = travellers;
    }

    if (body.startDate !== undefined) {
      const parsed = new Date(`${String(body.startDate)}T00:00:00Z`);
      if (Number.isNaN(parsed.getTime())) {
        return NextResponse.json({ error: "Invalid start date." }, { status: 400 });
      }
      data.startDate = parsed;
    }

    if (body.notes !== undefined) {
      data.notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: "No fields to update." }, { status: 400 });
    }

    const updated = await prisma.booking.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      booking: {
        ...updated,
        startDate: updated.startDate.toISOString().slice(0, 10),
      },
    });
  } catch (error) {
    console.error("Update booking error:", error);
    return NextResponse.json({ error: "Could not update booking." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    await prisma.booking.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete booking error:", error);
    return NextResponse.json({ error: "Could not delete booking." }, { status: 500 });
  }
}
