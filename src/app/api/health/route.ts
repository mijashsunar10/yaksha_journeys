import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const [collections, packages, enquiries, bookings, reviews] =
      await Promise.all([
        prisma.collection.count(),
        prisma.package.count(),
        prisma.enquiry.count(),
        prisma.booking.count(),
        prisma.review.count(),
      ]);

    return NextResponse.json({
      status: "ok",
      database: "connected",
      counts: { collections, packages, enquiries, bookings, reviews },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";
    return NextResponse.json(
      { status: "error", database: "disconnected", message },
      { status: 500 },
    );
  }
}
