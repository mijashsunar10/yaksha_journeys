import type { Metadata } from "next";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { categoryPages } from "@/data/catalog";
import { getPackagesByCategory } from "@/lib/public-data";

const meta = categoryPages["kailash-yatra"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default async function KailashYatraPage() {
  return (
    <CollectionPageView
      category="kailash-yatra"
      heroTitle={meta.title}
      heroSubtitle={meta.subtitle}
      heroImage={meta.heroImage}
      sectionHeading={meta.sectionHeading}
      sectionSubtitle="Overland road journeys via Kerung and helicopter charters via Simikot & Hilsa."
      items={await getPackagesByCategory("kailash-yatra")}
    />
  );
}
