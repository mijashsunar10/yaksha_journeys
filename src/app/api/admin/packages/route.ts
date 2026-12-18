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
} from "@/lib/mappers";

const VALID_DIFFICULTIES = new Set<string>(Object.values(Difficulty));

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await prisma.package.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ packages: rows.map(serializePackage) });
}

export async function POST(request: Request) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const slug = slugify(typeof body.slug === "string" && body.slug.trim() ? body.slug : title);
    const category = toPrismaCategory(typeof body.category === "string" ? body.category : "");
    const collectionSlug = typeof body.collectionSlug === "string" ? body.collectionSlug.trim() : "";
    const regionLabel = typeof body.regionLabel === "string" ? body.regionLabel.trim() : "";
    const duration = typeof body.duration === "string" ? body.duration.trim() : "";
    const days = Math.max(1, Number.parseInt(String(body.days ?? 1), 10) || 1);
    const ascent = typeof body.ascent === "string" && body.ascent.trim() ? body.ascent.trim() : "–";
    const distance = typeof body.distance === "string" && body.distance.trim() ? body.distance.trim() : "–";
    const maxAltitude = typeof body.maxAltitude === "string" && body.maxAltitude.trim() ? body.maxAltitude.trim() : null;
    const difficultyRaw = typeof body.difficulty === "string" ? body.difficulty.trim() : "Moderate";
    const difficulty = VALID_DIFFICULTIES.has(difficultyRaw) ? (difficultyRaw as Difficulty) : Difficulty.Moderate;
    const priceFrom = Math.max(0, Math.round(Number(body.priceFrom ?? 0) || 0));
    const bestSeason = typeof body.bestSeason === "string" ? body.bestSeason.trim() : "";
    const image =
      typeof body.image === "string" && body.image.trim()
        ? body.image.trim()
        : "/images/trips/everest.webp";
    const badge = typeof body.badge === "string" && body.badge.trim() ? body.badge.trim() : null;
    const summary = typeof body.summary === "string" ? body.summary.trim() : "";
    const highlights = parseStringArray(body.highlights);
    const included = parseStringArray(body.included);
    const excluded = parseStringArray(body.excluded);
    const itinerary = parseItinerary(body.itinerary);
    const published = typeof body.published === "boolean" ? body.published : true;

    if (!title || !slug || !category || !collectionSlug || !regionLabel || !duration || !bestSeason || !summary) {
      return NextResponse.json(
        { error: "Please fill in all required fields (title, slug, category, collection, region, duration, season, summary)." },
        { status: 400 },
      );
    }

    const [existingPkg, existingCol] = await Promise.all([
      prisma.package.findUnique({ where: { slug }, select: { id: true } }),
      prisma.collection.findUnique({ where: { slug: collectionSlug }, select: { slug: true } }),
    ]);

    if (existingPkg) {
      return NextResponse.json({ error: `A package with slug "${slug}" already exists.` }, { status: 409 });
    }
    if (!existingCol) {
      return NextResponse.json({ error: `Collection "${collectionSlug}" does not exist.` }, { status: 400 });
    }

    const created = await prisma.package.create({
      data: {
        slug,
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

    return NextResponse.json({ package: serializePackage(created) }, { status: 201 });
  } catch (error) {
    console.error("Create package error:", error);
    return NextResponse.json({ error: "Could not create package." }, { status: 500 });
  }
}
