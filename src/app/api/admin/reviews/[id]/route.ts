import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";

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
      published?: boolean;
      name?: string;
      from?: string;
      trip?: string;
      rating?: number;
      quote?: string;
    } = {};

    if (typeof body.published === "boolean") data.published = body.published;
    if (typeof body.name === "string" && body.name.trim()) data.name = body.name.trim();
    if (typeof body.from === "string" && body.from.trim()) data.from = body.from.trim();
    if (typeof body.trip === "string" && body.trip.trim()) data.trip = body.trip.trim();
    if (typeof body.quote === "string" && body.quote.trim()) data.quote = body.quote.trim();
    if (body.rating !== undefined) {
      const r = Number.parseInt(String(body.rating), 10);
      if (Number.isFinite(r)) data.rating = Math.max(1, Math.min(5, r));
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: "No fields to update." }, { status: 400 });
    }

    const review = await prisma.review.update({
      where: { id },
      data,
    });
    revalidatePublic("reviews");

    return NextResponse.json({ review });
  } catch (error) {
    console.error("Update review error:", error);
    return NextResponse.json({ error: "Could not update review." }, { status: 500 });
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
    await prisma.review.delete({ where: { id } });
    revalidatePublic("reviews");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete review error:", error);
    return NextResponse.json({ error: "Could not delete review." }, { status: 500 });
  }
}
