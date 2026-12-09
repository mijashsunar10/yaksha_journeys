import type { Metadata } from "next";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { categoryPages, getPackagesByCategory } from "@/data/catalog";

const meta = categoryPages["kailash-yatra"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default function KailashYatraPage() {
  return (
    <CollectionPageView
      category="kailash-yatra"
      heroTitle={meta.title}
      heroSubtitle={meta.subtitle}
      heroImage={meta.heroImage}
      sectionHeading={meta.sectionHeading}
      sectionSubtitle="Overland road journeys via Kerung and helicopter charters via Simikot & Hilsa."
      items={getPackagesByCategory("kailash-yatra")}
    />
  );
}
