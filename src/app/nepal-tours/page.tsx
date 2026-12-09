import type { Metadata } from "next";
import { CollectionPageView } from "@/components/trips/CollectionPageView";
import { categoryPages, getPackagesByCategory } from "@/data/catalog";

const meta = categoryPages["nepal-tours"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.subtitle,
};

export default function NepalToursPage() {
  return (
    <CollectionPageView
      category="nepal-tours"
      heroTitle={meta.title}
      heroSubtitle={meta.subtitle}
      heroImage={meta.heroImage}
      sectionHeading={meta.sectionHeading}
      sectionSubtitle="Private cultural, lakeside, wildlife and family tour packages across Nepal."
      items={getPackagesByCategory("nepal-tours")}
    />
  );
}
