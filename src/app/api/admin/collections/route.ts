import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";
import { slugify, toPrismaCategory, toUiCategory } from "@/lib/mappers";

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await prisma.collection.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { packages: true } } },
  });

  const collections = rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    category: toUiCategory(c.category),
    title: c.title,
    sectionHeading: c.sectionHeading,
    subtitle: c.subtitle,
    description: c.description,
    heroImage: c.heroImage,
    sortOrder: c.sortOrder,
    count: c._count.packages,
  }));

  return NextResponse.json({ collections });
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
    const subtitle = typeof body.subtitle === "string" ? body.subtitle.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const heroImage =
      typeof body.heroImage === "string" && body.heroImage.trim()
        ? body.heroImage.trim()
        : "/images/trips/prayerflags.webp";
    const sectionHeading =
      typeof body.sectionHeading === "string" && body.sectionHeading.trim()
        ? body.sectionHeading.trim()
        : title.toUpperCase();

    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }
    if (!slug) {
      return NextResponse.json({ error: "A valid slug is required." }, { status: 400 });
    }
    if (!category) {
      return NextResponse.json({ error: "Valid category is required." }, { status: 400 });
    }
    if (!subtitle) {
      return NextResponse.json({ error: "Subtitle is required." }, { status: 400 });
    }

    const existing = await prisma.collection.findUnique({ where: { slug }, select: { id: true } });
    if (existing) {
      return NextResponse.json({ error: `A collection with slug "${slug}" already exists.` }, { status: 409 });
    }

    const count = await prisma.collection.count();
    const created = await prisma.collection.create({
      data: {
        slug,
        category,
        title,
        sectionHeading,
        subtitle,
        description,
        heroImage,
        sortOrder: count,
      },
    });
    revalidatePublic("catalog");

    return NextResponse.json(
      {
        collection: {
          id: created.id,
          slug: created.slug,
          category: toUiCategory(created.category),
          title: created.title,
          sectionHeading: created.sectionHeading,
          subtitle: created.subtitle,
          description: created.description,
          heroImage: created.heroImage,
          sortOrder: created.sortOrder,
          count: 0,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create collection error:", error);
    return NextResponse.json({ error: "Could not create collection." }, { status: 500 });
  }
}
