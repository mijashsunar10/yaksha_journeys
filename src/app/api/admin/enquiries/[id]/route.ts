import { NextResponse } from "next/server";
import { EnquiryStatus } from "@/generated/prisma/client";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

const VALID_STATUSES = new Set<string>(Object.values(EnquiryStatus));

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
    const body = (await request.json()) as {
      status?: unknown;
      notes?: unknown;
    };

    const data: { status?: EnquiryStatus; notes?: string | null } = {};

    if (body.status !== undefined) {
      if (typeof body.status !== "string" || !VALID_STATUSES.has(body.status)) {
        return NextResponse.json({ error: "Invalid enquiry status." }, { status: 400 });
      }
      data.status = body.status as EnquiryStatus;
    }

    if (body.notes !== undefined) {
      data.notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: "No fields to update." }, { status: 400 });
    }

    const updated = await prisma.enquiry.update({
      where: { id },
      data,
    });

    return NextResponse.json({ enquiry: updated });
  } catch (error) {
    console.error("Update enquiry error:", error);
    return NextResponse.json({ error: "Could not update enquiry." }, { status: 500 });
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
    await prisma.enquiry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete enquiry error:", error);
    return NextResponse.json({ error: "Could not delete enquiry." }, { status: 500 });
  }
}
