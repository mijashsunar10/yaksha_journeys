import {
  CategoryKey as PrismaCategoryKey,
  type Package as PrismaPackage,
} from "@/generated/prisma/client";
import type { CategoryKey as UiCategoryKey } from "@/data/catalog";

export type DayStep = { day: string; title: string; detail: string };

export function toPrismaCategory(cat: string): PrismaCategoryKey | null {
  if (cat === "trekking") return PrismaCategoryKey.trekking;
  if (cat === "nepal-tours" || cat === "nepal_tours") return PrismaCategoryKey.nepal_tours;
  if (cat === "kailash-yatra" || cat === "kailash_yatra") return PrismaCategoryKey.kailash_yatra;
  return null;
}

export function toUiCategory(cat: PrismaCategoryKey): UiCategoryKey {
  if (cat === PrismaCategoryKey.nepal_tours) return "nepal-tours";
  if (cat === PrismaCategoryKey.kailash_yatra) return "kailash-yatra";
  return "trekking";
}

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function parseStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val
      .filter((x): x is string => typeof x === "string")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (typeof val === "string") {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function parseItinerary(val: unknown): DayStep[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item, idx) => {
      if (!item || typeof item !== "object") return null;
      const obj = item as Record<string, unknown>;
      const day = typeof obj.day === "string" && obj.day.trim() ? obj.day.trim() : `Day ${idx + 1}`;
      const title = typeof obj.title === "string" ? obj.title.trim() : "";
      const detail = typeof obj.detail === "string" ? obj.detail.trim() : "";
      if (!title && !detail) return null;
      return { day, title, detail };
    })
    .filter((x): x is DayStep => x !== null);
}

export function serializePackage(p: PrismaPackage) {
  const itinerary = Array.isArray(p.itinerary) ? (p.itinerary as DayStep[]) : [];
  return {
    id: p.id,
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
    itinerary,
    included: p.included,
    excluded: p.excluded,
    published: p.published,
  };
}
