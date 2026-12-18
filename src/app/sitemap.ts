import type { MetadataRoute } from "next";
import { getCollections, getPackages } from "@/lib/public-data";

const BASE = "https://yakshajourneys.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [packages, collections] = await Promise.all([getPackages(), getCollections()]);
  const pages = [
    "",
    "/trekking",
    "/nepal-tours",
    "/kailash-yatra",
    "/plan-my-trip",
    "/visa-flights",
    "/about",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...collections.map((c) => ({ url: `${BASE}/${c.category}/${c.slug}`, priority: 0.7 })),
    ...packages.map((p) => ({ url: `${BASE}/trips/${p.slug}`, priority: 0.9 })),
  ];
}
