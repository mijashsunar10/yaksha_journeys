import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  LuCalendar,
  LuCheck,
  LuChevronRight,
  LuCompass,
  LuGauge,
  LuMail,
  LuMountain,
  LuPhone,
  LuRoute,
  LuSun,
  LuX,
} from "react-icons/lu";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LineHeading } from "@/components/trips/LineHeading";
import { PackageCard } from "@/components/trips/PackageCard";
import { TripBookingForm } from "@/components/trips/TripBookingForm";
import { FaqList } from "@/components/ui/FaqList";
import { categoryFaqs } from "@/data/faqs";
import { categoryPages } from "@/data/catalog";
import { getPackageBySlug, getPackages, getRelatedPackages } from "@/lib/public-data";
import { waLink } from "@/lib/site";
import { getSiteSettings } from "@/lib/public-data";

export async function generateStaticParams() {
  return (await getPackages()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const trip = await getPackageBySlug(slug);
  if (!trip) return {};
  return {
    title: trip.title,
    description: trip.summary,
  };
}

function TripDetailFallback() {
  return (
    <main className="min-h-screen bg-brand-mist">
      <div className="h-[340px] bg-brand-ink" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="h-8 w-64 animate-pulse rounded-xl bg-brand-purple/10" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
          <div className="h-80 animate-pulse rounded-3xl bg-white" />
        </div>
      </div>
    </main>
  );
}

export default function TripDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Navbar />
      <Suspense fallback={<TripDetailFallback />}>
        <TripDetailContent params={params} />
      </Suspense>
      <Footer />
      <FloatingContact />
    </>
  );
}

async function TripDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const site = await getSiteSettings();
  const { slug } = await params;
  const trip = await getPackageBySlug(slug);
  if (!trip) notFound();

  const catMeta = categoryPages[trip.category];
  const related = await getRelatedPackages(trip, 3);

  return (
    <main className="bg-brand-mist">
        {/* Hero Banner */}
        <section className="relative isolate overflow-hidden bg-brand-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
          <Image src={trip.image} alt={trip.title} fill priority sizes="100vw" className="object-cover opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-brand-ink/55" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75">
              <Link href="/" className="transition-colors hover:text-brand-gold-light">
                Home
              </Link>
              <LuChevronRight className="text-white/45" aria-hidden="true" />
              <Link href={`/${trip.category}`} className="transition-colors hover:text-brand-gold-light">
                {catMeta.title}
              </Link>
              <LuChevronRight className="text-white/45" aria-hidden="true" />
              <span className="text-brand-gold-light">{trip.title}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur">
                {trip.regionLabel}
              </span>
              {trip.badge && (
                <span className="rounded-full bg-brand-gold-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
                  {trip.badge}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {trip.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">{trip.summary}</p>
          </div>
        </section>

        {/* Main Content + Sticky Enquiry Sidebar */}
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
            {/* Left Details Column */}
            <div className="space-y-8">
              {/* Quick Facts Strip */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { icon: LuCalendar, label: "Duration", value: trip.duration },
                  { icon: LuMountain, label: trip.ascentLabel ?? "Ascent", value: trip.ascent },
                  { icon: LuRoute, label: trip.distanceLabel ?? "Distance", value: trip.distance },
                  { icon: LuGauge, label: "Difficulty", value: trip.difficulty },
                  { icon: LuCompass, label: "Max Altitude", value: trip.maxAltitude ?? "Valley level" },
                  { icon: LuSun, label: "Best Season", value: trip.bestSeason },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3.5 rounded-2xl border border-brand-purple/10 bg-white p-4 shadow-[0_4px_16px_rgba(90,31,140,0.05)]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-purple/10 text-brand-purple">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[0.7rem] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                      <p className="text-sm font-bold text-brand-purple-dark">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-extrabold uppercase tracking-wide text-brand-purple-dark">Trip Highlights</h2>
                <ul className="mt-5 space-y-3.5">
                  {trip.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-slate-700">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-purple/10 text-brand-purple">
                        <LuCheck className="h-3.5 w-3.5" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outline Itinerary */}
              <div className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-extrabold uppercase tracking-wide text-brand-purple-dark">Outline Itinerary</h2>
                <ol className="mt-6 space-y-5">
                  {trip.itinerary.map((step) => (
                    <li
                      key={step.day}
                      className="relative rounded-2xl border border-brand-purple/10 bg-brand-mist p-5 transition-colors hover:border-brand-purple/30"
                    >
                      <span className="inline-block rounded-full bg-brand-purple px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                        {step.day}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold text-brand-purple-dark">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Included / Excluded */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-emerald-200/70 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide text-emerald-800">What&apos;s Included</h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                    {trip.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-rose-200/70 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide text-rose-800">Not Included</h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                    {trip.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <LuX className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ */}
              <div className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-extrabold uppercase tracking-wide text-brand-purple-dark">Good to Know</h2>
                <div className="mt-5">
                  <FaqList items={categoryFaqs[trip.category]} />
                </div>
                <Link href="/faq" className="mt-5 inline-block text-sm font-bold text-brand-purple hover:underline">
                  See all FAQs →
                </Link>
              </div>
            </div>

            {/* Right Sticky Booking / Enquiry Card */}
            <aside className="rounded-3xl border border-brand-purple/15 bg-white p-6 shadow-[0_14px_40px_-15px_rgba(90,31,140,0.2)] lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto sm:p-7">
              {trip.priceFrom > 0 ? (
                <>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Starting From</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-brand-purple-dark">
                      US${trip.priceFrom.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm text-slate-500">/ person</span>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Price</p>
                  <p className="mt-1 font-display text-3xl font-bold text-brand-purple-dark">On request</p>
                </>
              )}
              <p className="mt-2 text-xs text-slate-500">
                Private &amp; small-group departures available. Transparent pricing with zero hidden fees.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={waLink(site.whatsapp, 
                    `Hi Yaksha Journeys! I'd like details and availability for "${trip.title}" (${trip.duration}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
                >
                  <FaWhatsapp className="text-lg" /> Enquire on WhatsApp
                </a>
                <TripBookingForm
                  tripTitle={`${trip.title} (${trip.duration})`}
                  interest={
                    trip.category === "kailash-yatra"
                      ? "Kailash Yatra"
                      : trip.category === "nepal-tours"
                        ? "Nepal Tour"
                        : "Trekking"
                  }
                />
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Trip Enquiry: ${trip.title}`)}`}
                  className="flex w-full items-center justify-center gap-2 text-xs font-semibold text-slate-500 hover:text-brand-purple"
                >
                  <LuMail className="text-sm" /> or email {site.email}
                </a>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-brand-purple-dark">
                  <LuPhone className="h-4 w-4 text-brand-purple" /> {site.phone}
                </p>
                <p className="mt-1 text-xs text-slate-500">{site.hours} · Local Kathmandu experts</p>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Packages */}
        {related.length > 0 && (
          <section className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <LineHeading title="SIMILAR TRIPS YOU MAY LIKE" />
              <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <PackageCard key={item.slug} item={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
  );
}
