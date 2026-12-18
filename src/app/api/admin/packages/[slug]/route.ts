import { NextResponse } from "next/server";
import { Difficulty } from "@/generated/prisma/client";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";
import {
  parseItinerary,
  parseStringArray,
  serializePackage,
  slugify,
  toPrismaCategory,
  type DayStep,
} from "@/lib/mappers";

const VALID_DIFFICULTIES = new Set<string>(Object.values(Difficulty));

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const pkg = await prisma.package.findUnique({ where: { slug } });
  if (!pkg) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }

  return NextResponse.json({ package: serializePackage(pkg) });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug: currentSlug } = await context.params;

  try {
    const existing = await prisma.package.findUnique({ where: { slug: currentSlug } });
    if (!existing) {
      return NextResponse.json({ error: "Package not found." }, { status: 404 });
    }

    const body = (await request.json()) as Record<string, unknown>;

    const title = typeof body.title === "string" ? body.title.trim() : existing.title;
    const nextSlug =
      typeof body.slug === "string" && body.slug.trim() ? slugify(body.slug) : existing.slug;
    const category =
      typeof body.category === "string" ? toPrismaCategory(body.category) : existing.category;
    const collectionSlug =
      typeof body.collectionSlug === "string" && body.collectionSlug.trim()
        ? body.collectionSlug.trim()
        : existing.collectionSlug;
    const regionLabel =
      typeof body.regionLabel === "string" ? body.regionLabel.trim() : existing.regionLabel;
    const duration = typeof body.duration === "string" ? body.duration.trim() : existing.duration;
    const days =
      body.days !== undefined
        ? Math.max(1, Number.parseInt(String(body.days), 10) || 1)
        : existing.days;
    const ascent =
      body.ascent !== undefined
        ? (typeof body.ascent === "string" && body.ascent.trim() ? body.ascent.trim() : "–")
        : existing.ascent;
    const distance =
      body.distance !== undefined
        ? (typeof body.distance === "string" && body.distance.trim() ? body.distance.trim() : "–")
        : existing.distance;
    const maxAltitude =
      body.maxAltitude !== undefined
        ? (typeof body.maxAltitude === "string" && body.maxAltitude.trim() ? body.maxAltitude.trim() : null)
        : existing.maxAltitude;
    const difficulty =
      typeof body.difficulty === "string" && VALID_DIFFICULTIES.has(body.difficulty)
        ? (body.difficulty as Difficulty)
        : existing.difficulty;
    const priceFrom =
      body.priceFrom !== undefined
        ? Math.max(0, Math.round(Number(body.priceFrom) || 0))
        : existing.priceFrom;
    const bestSeason =
      typeof body.bestSeason === "string" ? body.bestSeason.trim() : existing.bestSeason;
    const image =
      typeof body.image === "string" && body.image.trim() ? body.image.trim() : existing.image;
    const badge =
      body.badge !== undefined
        ? (typeof body.badge === "string" && body.badge.trim() ? body.badge.trim() : null)
        : existing.badge;
    const summary = typeof body.summary === "string" ? body.summary.trim() : existing.summary;
    const highlights =
      body.highlights !== undefined ? parseStringArray(body.highlights) : existing.highlights;
    const included =
      body.included !== undefined ? parseStringArray(body.included) : existing.included;
    const excluded =
      body.excluded !== undefined ? parseStringArray(body.excluded) : existing.excluded;
    const itinerary =
      body.itinerary !== undefined
        ? parseItinerary(body.itinerary)
        : (existing.itinerary as DayStep[]);
    const published = typeof body.published === "boolean" ? body.published : existing.published;

    if (!title || !nextSlug || !category || !collectionSlug || !regionLabel || !duration || !bestSeason || !summary) {
      return NextResponse.json({ error: "Required package fields cannot be empty." }, { status: 400 });
    }

    if (nextSlug !== existing.slug) {
      const conflict = await prisma.package.findUnique({ where: { slug: nextSlug }, select: { id: true } });
      if (conflict) {
        return NextResponse.json({ error: `Slug "${nextSlug}" is already in use.` }, { status: 409 });
      }
    }

    if (collectionSlug !== existing.collectionSlug) {
      const col = await prisma.collection.findUnique({ where: { slug: collectionSlug }, select: { slug: true } });
      if (!col) {
        return NextResponse.json({ error: `Collection "${collectionSlug}" does not exist.` }, { status: 400 });
      }
    }

    const updated = await prisma.package.update({
      where: { id: existing.id },
      data: {
        slug: nextSlug,
        title,
        category,
        collectionSlug,
        regionLabel,
        duration,
        days,
        ascent,
        distance,
        maxAltitude,
        difficulty,
        priceFrom,
        bestSeason,
        image,
        badge,
        summary,
        highlights,
        itinerary,
        included,
        excluded,
        published,
      },
    });
    revalidatePublic("catalog");

    return NextResponse.json({ package: serializePackage(updated) });
  } catch (error) {
    console.error("Update package error:", error);
    return NextResponse.json({ error: "Could not update package." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;

  try {
    await prisma.package.delete({ where: { slug } });
    revalidatePublic("catalog");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete package error:", error);
    return NextResponse.json({ error: "Could not delete package." }, { status: 500 });
  }
}
