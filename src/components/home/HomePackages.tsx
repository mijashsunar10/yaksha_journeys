import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { LineHeading } from "@/components/trips/LineHeading";
import { PackageCard } from "@/components/trips/PackageCard";
import type { CategoryKey } from "@/data/catalog";
import { getPackages } from "@/lib/public-data";

const homeSections: {
  key: CategoryKey;
  heading: string;
  subtitle: string;
  href: string;
  cta: string;
  bg: string;
}[] = [
  {
    key: "trekking",
    heading: "TRIPS OF NEPAL TREKKING",
    subtitle: "Iconic Himalayan trails across Annapurna, Everest, Langtang & Manaslu.",
    href: "/trekking",
    cta: "View All Trekking Packages",
    bg: "bg-white",
  },
  {
    key: "nepal-tours",
    heading: "TRIPS OF NEPAL TOURS",
    subtitle: "UNESCO heritage cities, lakeside Pokhara retreats & Chitwan jungle safaris.",
    href: "/nepal-tours",
    cta: "View All Nepal Tours",
    bg: "bg-brand-mist",
  },
  {
    key: "kailash-yatra",
    heading: "PACKAGES OF KAILASH YATRA",
    subtitle: "Sacred Mount Kailash & Lake Mansarovar journeys by overland road or helicopter.",
    href: "/kailash-yatra",
    cta: "View All Kailash Packages",
    bg: "bg-white",
  },
];

/**
 * Showcases 3 screenshot-style package cards per main category directly on the home page,
 * each linking into its full listing page and individual trip detail page.
 */
export async function HomePackages() {
  const all = await getPackages();
  return (
    <div id="trips">
      {homeSections.map((section) => {
        const items = all.filter((p) => p.category === section.key).slice(0, 3);
        return (
          <section key={section.key} className={`${section.bg} py-16 sm:py-20`}>
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <LineHeading title={section.heading} subtitle={section.subtitle} />

              <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <PackageCard key={item.slug} item={item} />
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link
                  href={section.href}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-purple bg-white px-7 py-3 text-sm font-bold text-brand-purple-dark shadow-sm transition-all duration-300 hover:bg-brand-purple hover:text-white"
                >
                  {section.cta} <LuArrowRight />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
