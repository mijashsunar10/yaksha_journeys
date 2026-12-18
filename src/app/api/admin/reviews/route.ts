import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";

async function generateReviewCode(): Promise<string> {
  const existing = await prisma.review.findMany({
    where: { code: { startsWith: "RV-" } },
    select: { code: true },
  });

  let maxNum = 0;
  for (const row of existing) {
    const num = Number.parseInt(row.code.replace("RV-", ""), 10);
    if (Number.isFinite(num) && num > maxNum) maxNum = num;
  }
  return `RV-${maxNum + 1}`;
}

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ reviews });
}

export async function POST(request: Request) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const from = typeof body.from === "string" ? body.from.trim() : "";
    const trip = typeof body.trip === "string" ? body.trip.trim() : "";
    const quote = typeof body.quote === "string" ? body.quote.trim() : "";
    const ratingRaw = Number.parseInt(String(body.rating ?? 5), 10);
    const rating = Number.isFinite(ratingRaw) ? Math.max(1, Math.min(5, ratingRaw)) : 5;
    const published = typeof body.published === "boolean" ? body.published : true;

    if (!name || !from || !trip || !quote) {
      return NextResponse.json({ error: "Name, country, trip, and quote are required." }, { status: 400 });
    }

    const code = await generateReviewCode();
    const review = await prisma.review.create({
      data: {
        code,
        name,
        from,
        trip,
        rating,
        quote,
        published,
      },
    });
    revalidatePublic("reviews");

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("Create review error:", error);
    return NextResponse.json({ error: "Could not save review." }, { status: 500 });
  }
}
