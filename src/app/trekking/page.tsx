import type { Metadata } from "next";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { categoryPages } from "@/data/catalog";
import { getPackagesByCategory } from "@/lib/public-data";

const meta = categoryPages.trekking;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default async function TrekkingPage() {
  return (
    <CollectionPageView
      category="trekking"
      heroTitle={meta.title}
      heroSubtitle={meta.subtitle}
      heroImage={meta.heroImage}
      sectionHeading={meta.sectionHeading}
      sectionSubtitle="Choose a classic trail or browse by Himalayan region above."
      items={await getPackagesByCategory("trekking")}
    />
  );
}
