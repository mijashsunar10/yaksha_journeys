import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { LuArrowRight, LuChevronRight } from "react-icons/lu";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LineHeading } from "@/components/trips/LineHeading";
import { PackageCard } from "@/components/trips/PackageCard";
import { categoryPages, type CategoryKey, type PackageItem } from "@/data/catalog";
import { getCollectionsByCategory } from "@/lib/public-data";
import { waLink } from "@/lib/site";
import { getSiteSettings } from "@/lib/public-data";

type Props = {
  category: CategoryKey;
  activeCollectionSlug?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  sectionHeading: string;
  sectionSubtitle?: string;
  items: PackageItem[];
};

export async function CollectionPageView({
  category,
  activeCollectionSlug,
  heroTitle,
  heroSubtitle,
  heroImage,
  sectionHeading,
  sectionSubtitle,
  items,
}: Props) {
  const site = await getSiteSettings();
  const catMeta = categoryPages[category];
  const subCollections = await getCollectionsByCategory(category);

  return (
    <>
      <Navbar />
      <main className="bg-brand-mist">
        {/* Compact Scenic Hero Banner */}
        <section className="relative isolate overflow-hidden bg-brand-ink pb-14 pt-32 sm:pb-16 sm:pt-36">
          <Image
            src={heroImage}
            alt={heroTitle}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-brand-ink/60" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75">
              <Link href="/" className="transition-colors hover:text-brand-gold-light">
                Home
              </Link>
              <LuChevronRight className="text-white/45" aria-hidden="true" />
              {activeCollectionSlug ? (
                <>
                  <Link href={`/${category}`} className="transition-colors hover:text-brand-gold-light">
                    {catMeta.title}
                  </Link>
                  <LuChevronRight className="text-white/45" aria-hidden="true" />
                  <span className="text-brand-gold-light">{heroTitle}</span>
                </>
              ) : (
                <span className="text-brand-gold-light">{heroTitle}</span>
              )}
            </nav>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{heroSubtitle}</p>
          </div>
        </section>

        {/* Sub-region / Sub-tour Quick Navigation Pills */}
        {subCollections.length > 0 && (
          <div className="border-b border-brand-purple/10 bg-white">
            <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
              <Link
                href={`/${category}`}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all ${
                  !activeCollectionSlug
                    ? "bg-gradient-to-r from-brand-purple to-brand-purple-light text-white shadow-sm"
                    : "bg-brand-mist text-brand-ink/80 hover:bg-brand-purple/10 hover:text-brand-purple"
                }`}
              >
                All {catMeta.title}
              </Link>
              {subCollections.map((col) => {
                const isActive = activeCollectionSlug === col.slug;
                return (
                  <Link
                    key={col.slug}
                    href={`/${category}/${col.slug}`}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-brand-purple to-brand-purple-light text-white shadow-sm"
                        : "bg-brand-mist text-brand-ink/80 hover:bg-brand-purple/10 hover:text-brand-purple"
                    }`}
                  >
                    {col.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Screenshot-Style Trip Cards Grid */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <LineHeading title={sectionHeading} subtitle={sectionSubtitle} />

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>

          {/* Custom Trip Banner */}
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-ink via-brand-purple-dark to-brand-purple p-8 text-white shadow-xl sm:flex-row sm:p-10">
            <div className="text-center sm:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light">Tailor-made itineraries</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Want to customise dates, pace or group size?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/80">
                Every trek, Nepal tour and Kailash Yatra can be personalised around your arrival dates, hotel preference
                and comfort level.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
              <a
                href={waLink(site.whatsapp, `Hi Yaksha Journeys! I'm interested in ${heroTitle} packages.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <FaWhatsapp className="text-lg" /> WhatsApp Us
              </a>
              <Link
                href="/#explore"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white hover:text-brand-purple-dark"
              >
                Explore All Regions <LuArrowRight />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
