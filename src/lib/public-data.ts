import { cacheLife, cacheTag } from "next/cache";
import type { CategoryKey, CollectionMeta, PackageItem } from "@/data/catalog";
import { prisma } from "@/lib/db";
import { toPrismaCategory, toUiCategory, type DayStep } from "@/lib/mappers";
import { site as siteDefaults, type SiteInfo } from "@/lib/site";

/**
 * Public-site reads from the database. Cached and tagged so admin
 * mutations (see revalidatePublic) show up on the site right away.
 */
export const PUBLIC_TAGS = {
  catalog: "catalog",
  reviews: "reviews",
  settings: "settings",
} as const;

export async function getPackages(): Promise<PackageItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLIC_TAGS.catalog);

  const rows = await prisma.package.findMany({
    where: { published: true },
    orderBy: [{ createdAt: "asc" }],
  });

  return rows.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: toUiCategory(p.category),
    collectionSlug: p.collectionSlug,
    extraCollections: p.extraCollections,
    regionLabel: p.regionLabel,
    duration: p.duration,
    days: p.days,
    ascentLabel: p.ascentLabel ?? undefined,
    ascent: p.ascent,
    distanceLabel: p.distanceLabel ?? undefined,
    distance: p.distance,
    maxAltitude: p.maxAltitude ?? undefined,
    difficulty: p.difficulty,
    priceFrom: p.priceFrom,
    bestSeason: p.bestSeason,
    image: p.image,
    badge: p.badge ?? undefined,
    summary: p.summary,
    highlights: p.highlights,
    itinerary: Array.isArray(p.itinerary) ? (p.itinerary as DayStep[]) : [],
    included: p.included,
    excluded: p.excluded,
  }));
}

export async function getCollections(): Promise<CollectionMeta[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLIC_TAGS.catalog);

  const rows = await prisma.collection.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((c) => ({
    slug: c.slug,
    category: toUiCategory(c.category),
    title: c.title,
    sectionHeading: c.sectionHeading,
    subtitle: c.subtitle,
    heroImage: c.heroImage,
    description: c.description,
  }));
}

export async function getPackagesByCategory(category: CategoryKey) {
  return (await getPackages()).filter((p) => p.category === category);
}

export async function getPackagesByCollection(collectionSlug: string) {
  return (await getPackages()).filter(
    (p) => p.collectionSlug === collectionSlug || p.extraCollections?.includes(collectionSlug),
  );
}

export async function getCollection(category: CategoryKey, slug: string) {
  return (await getCollections()).find((c) => c.category === category && c.slug === slug);
}

export async function getCollectionsByCategory(category: CategoryKey) {
  return (await getCollections()).filter((c) => c.category === category);
}

export async function getPackageBySlug(slug: string) {
  return (await getPackages()).find((p) => p.slug === slug);
}

export async function getRelatedPackages(item: PackageItem, count = 3) {
  const all = await getPackages();
  const sameCollection = all.filter((p) => p.slug !== item.slug && p.collectionSlug === item.collectionSlug);
  const sameCategory = all.filter(
    (p) => p.slug !== item.slug && p.category === item.category && p.collectionSlug !== item.collectionSlug,
  );
  return [...sameCollection, ...sameCategory].slice(0, count);
}

export type PublicReview = { name: string; from: string; trip: string; quote: string; rating: number };

export async function getPublishedReviews(limit = 3): Promise<PublicReview[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLIC_TAGS.reviews);

  const rows = await prisma.review.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: limit,
    select: { name: true, from: true, trip: true, quote: true, rating: true },
  });
  return rows;
}

/** Company contact details from Admin → Settings, falling back to lib/site.ts defaults. */
export async function getSiteSettings(): Promise<SiteInfo> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLIC_TAGS.settings);

  const s = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (!s) return { ...siteDefaults, socials: { ...siteDefaults.socials } };
  return {
    name: s.name || siteDefaults.name,
    tagline: s.tagline || siteDefaults.tagline,
    phone: s.phone || siteDefaults.phone,
    whatsapp: s.whatsapp || siteDefaults.whatsapp,
    email: s.email || siteDefaults.email,
    address: s.address || siteDefaults.address,
    hours: s.hours || siteDefaults.hours,
    socials: {
      facebook: s.facebookUrl || "#",
      instagram: s.instagramUrl || "#",
      youtube: s.youtubeUrl || "#",
      tiktok: s.tiktokUrl || "#",
    },
  };
}

// Re-exported so callers needing the Prisma enum mapping don't reach into mappers.
export { toPrismaCategory };
