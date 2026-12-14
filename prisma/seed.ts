import "dotenv/config";
import crypto from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { CategoryKey, PrismaClient } from "../src/generated/prisma/client";
import { bookings, enquiries, reviews } from "../src/data/admin";
import { collections, packages } from "../src/data/catalog";
import { site } from "../src/lib/site";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set in .env");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function mapCategory(cat: string): CategoryKey {
  if (cat === "nepal-tours") return CategoryKey.nepal_tours;
  if (cat === "kailash-yatra") return CategoryKey.kailash_yatra;
  return CategoryKey.trekking;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  console.log("Seeding Yaksha Journeys PostgreSQL database...");

  // 1. Site settings
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: site.name,
      tagline: site.tagline,
      phone: site.phone,
      whatsapp: site.whatsapp,
      email: site.email,
      address: site.address,
      hours: site.hours,
      facebookUrl: site.socials.facebook === "#" ? "" : site.socials.facebook,
      instagramUrl: site.socials.instagram === "#" ? "" : site.socials.instagram,
      youtubeUrl: site.socials.youtube === "#" ? "" : site.socials.youtube,
    },
  });

  // 2. Default admin user (change password after first login)
  const adminEmail = process.env.ADMIN_EMAIL || "admin@yakshajourneys.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin1234";
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin",
      passwordHash: hashPassword(adminPassword),
      role: "admin",
    },
  });

  // 3. Collections
  for (let i = 0; i < collections.length; i++) {
    const c = collections[i];
    await prisma.collection.upsert({
      where: { slug: c.slug },
      update: {
        category: mapCategory(c.category),
        title: c.title,
        sectionHeading: c.sectionHeading,
        subtitle: c.subtitle,
        heroImage: c.heroImage,
        description: c.description,
        sortOrder: i,
      },
      create: {
        slug: c.slug,
        category: mapCategory(c.category),
        title: c.title,
        sectionHeading: c.sectionHeading,
        subtitle: c.subtitle,
        heroImage: c.heroImage,
        description: c.description,
        sortOrder: i,
      },
    });
  }

  // 4. Packages
  for (const p of packages) {
    await prisma.package.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        category: mapCategory(p.category),
        collectionSlug: p.collectionSlug,
        extraCollections: p.extraCollections ?? [],
        regionLabel: p.regionLabel,
        duration: p.duration,
        days: p.days,
        ascentLabel: p.ascentLabel ?? null,
        ascent: p.ascent,
        distanceLabel: p.distanceLabel ?? null,
        distance: p.distance,
        maxAltitude: p.maxAltitude ?? null,
        difficulty: p.difficulty,
        priceFrom: p.priceFrom,
        bestSeason: p.bestSeason,
        image: p.image,
        badge: p.badge ?? null,
        summary: p.summary,
        highlights: p.highlights,
        itinerary: p.itinerary,
        included: p.included,
        excluded: p.excluded,
      },
      create: {
        slug: p.slug,
        title: p.title,
        category: mapCategory(p.category),
        collectionSlug: p.collectionSlug,
        extraCollections: p.extraCollections ?? [],
        regionLabel: p.regionLabel,
        duration: p.duration,
        days: p.days,
        ascentLabel: p.ascentLabel ?? null,
        ascent: p.ascent,
        distanceLabel: p.distanceLabel ?? null,
        distance: p.distance,
        maxAltitude: p.maxAltitude ?? null,
        difficulty: p.difficulty,
        priceFrom: p.priceFrom,
        bestSeason: p.bestSeason,
        image: p.image,
        badge: p.badge ?? null,
        summary: p.summary,
        highlights: p.highlights,
        itinerary: p.itinerary,
        included: p.included,
        excluded: p.excluded,
      },
    });
  }

  // 5. Enquiries
  for (const e of enquiries) {
    await prisma.enquiry.upsert({
      where: { code: e.id },
      update: {},
      create: {
        code: e.id,
        name: e.name,
        email: e.email,
        phone: e.phone ?? null,
        country: e.country,
        interests: e.interests,
        trip: e.trip ?? null,
        dates: e.dates ?? null,
        travellers: e.travellers ?? null,
        message: e.message ?? null,
        source: e.source,
        status: e.status,
        createdAt: new Date(`${e.createdAt}T00:00:00Z`),
      },
    });
  }

  // 6. Bookings
  for (const b of bookings) {
    const pkg = await prisma.package.findUnique({ where: { slug: b.tripSlug } });
    await prisma.booking.upsert({
      where: { code: b.id },
      update: {},
      create: {
        code: b.id,
        customer: b.customer,
        email: b.email,
        country: b.country,
        trip: b.trip,
        tripSlug: pkg ? b.tripSlug : null,
        startDate: new Date(`${b.startDate}T00:00:00Z`),
        travellers: b.travellers,
        total: b.total,
        paid: b.paid,
        status: b.status,
        payment: b.payment,
      },
    });
  }

  // 7. Reviews
  for (const r of reviews) {
    await prisma.review.upsert({
      where: { code: r.id },
      update: {},
      create: {
        code: r.id,
        name: r.name,
        from: r.from,
        trip: r.trip,
        rating: r.rating,
        quote: r.quote,
        published: r.published,
      },
    });
  }

  console.log(
    `Seed complete: ${collections.length} collections, ${packages.length} packages, ${enquiries.length} enquiries, ${bookings.length} bookings, ${reviews.length} reviews.`,
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
