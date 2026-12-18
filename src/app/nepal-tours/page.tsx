import type { Metadata } from "next";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { categoryPages } from "@/data/catalog";
import { getPackagesByCategory } from "@/lib/public-data";

const meta = categoryPages["nepal-tours"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default async function NepalToursPage() {
  return (
    <CollectionPageView
      category="nepal-tours"
      heroTitle={meta.title}
      heroSubtitle={meta.subtitle}
      heroImage={meta.heroImage}
      sectionHeading={meta.sectionHeading}
      sectionSubtitle="Private cultural, lakeside, wildlife and family tour packages across Nepal."
      items={await getPackagesByCategory("nepal-tours")}
    />
  );
}
