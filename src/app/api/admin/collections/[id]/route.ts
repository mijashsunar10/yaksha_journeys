import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePublic } from "@/lib/revalidate";
import { slugify, toPrismaCategory, toUiCategory } from "@/lib/mappers";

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
    const current = await prisma.collection.findUnique({
      where: { id },
      include: { _count: { select: { packages: true } } },
    });
    if (!current) {
      return NextResponse.json({ error: "Collection not found." }, { status: 404 });
    }

    const title = typeof body.title === "string" ? body.title.trim() : current.title;
    const slug =
      typeof body.slug === "string" && body.slug.trim() ? slugify(body.slug) : current.slug;
    const category =
      typeof body.category === "string" ? toPrismaCategory(body.category) : current.category;
    const subtitle = typeof body.subtitle === "string" ? body.subtitle.trim() : current.subtitle;
    const description =
      typeof body.description === "string" ? body.description.trim() : current.description;
    const heroImage =
      typeof body.heroImage === "string" && body.heroImage.trim()
        ? body.heroImage.trim()
        : current.heroImage;
    const sectionHeading =
      typeof body.sectionHeading === "string" && body.sectionHeading.trim()
        ? body.sectionHeading.trim()
        : title.toUpperCase();

    if (!title || !slug || !category || !subtitle) {
      return NextResponse.json({ error: "Title, slug, category, and subtitle are required." }, { status: 400 });
    }

    if (slug !== current.slug) {
      const conflict = await prisma.collection.findUnique({ where: { slug }, select: { id: true } });
      if (conflict) {
        return NextResponse.json({ error: `Slug "${slug}" is already used by another collection.` }, { status: 409 });
      }
    }

    const updated = await prisma.collection.update({
      where: { id },
      data: {
        slug,
        category,
        title,
        sectionHeading,
        subtitle,
        description,
        heroImage,
      },
      include: { _count: { select: { packages: true } } },
    });
    revalidatePublic("catalog");

    return NextResponse.json({
      collection: {
        id: updated.id,
        slug: updated.slug,
        category: toUiCategory(updated.category),
        title: updated.title,
        sectionHeading: updated.sectionHeading,
        subtitle: updated.subtitle,
        description: updated.description,
        heroImage: updated.heroImage,
        sortOrder: updated.sortOrder,
        count: updated._count.packages,
      },
    });
  } catch (error) {
    console.error("Update collection error:", error);
    return NextResponse.json({ error: "Could not update collection." }, { status: 500 });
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
    const col = await prisma.collection.findUnique({
      where: { id },
      include: { _count: { select: { packages: true } } },
    });

    if (!col) {
      return NextResponse.json({ error: "Collection not found." }, { status: 404 });
    }

    if (col._count.packages > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete "${col.title}" because ${col._count.packages} package(s) still belong to it. Move or delete those packages first.`,
        },
        { status: 409 },
      );
    }

    await prisma.collection.delete({ where: { id } });
    revalidatePublic("catalog");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete collection error:", error);
    return NextResponse.json({ error: "Could not delete collection." }, { status: 500 });
  }
}
