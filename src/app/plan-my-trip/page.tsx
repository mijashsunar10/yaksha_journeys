import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuChevronRight, LuClock, LuCompass, LuMapPin, LuShieldCheck, LuSparkles } from "react-icons/lu";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TripPlanner } from "@/components/plan/TripPlanner";
import { getPackages } from "@/lib/public-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan My Trip",
  description: `Design a custom Nepal trek, cultural tour or Kailash Mansarovar Yatra with ${site.name}. Receive a free tailor-made itinerary within 24 hours.`,
};

const steps = [
  {
    num: "01",
    title: "Build your blueprint",
    text: "Pick your region, travel style, dates and group size in under a minute.",
  },
  {
    num: "02",
    title: "Expert itinerary in 24h",
    text: "A real Kathmandu specialist crafts a day-by-day route and transparent quote.",
  },
  {
    num: "03",
    title: "Refine & travel guarded",
    text: "Tweak anything you like until it fits. We handle permits, flights and guides.",
  },
];

export default async function PlanMyTripPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-mist">
        {/* Compact Scenic Hero Banner */}
        <section className="relative isolate overflow-hidden bg-brand-ink pb-10 pt-28 sm:pb-12 sm:pt-32">
          <Image
            src="/images/trips/amadablam.webp"
            alt="Ama Dablam rising above a Himalayan valley"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-brand-purple-dark/45" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75"
            >
              <Link href="/" className="transition-colors hover:text-brand-gold-light">
                Home
              </Link>
              <LuChevronRight className="text-white/45" aria-hidden="true" />
              <span className="text-brand-gold-light">Plan My Trip</span>
            </nav>

            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
              Craft your <span className="text-gold-gradient italic">custom Himalayan</span> journey
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Answer a few quick questions to get live budget estimates, matching packages and a free, tailor-made
              itinerary from our Kathmandu team.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-white/90">
              {[
                { icon: LuClock, text: "Custom itinerary in 24h" },
                { icon: LuSparkles, text: "100% tailor-made & private" },
                { icon: LuShieldCheck, text: "No obligation, zero hidden fees" },
                { icon: LuMapPin, text: "Local Kathmandu specialists" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/15 backdrop-blur"
                >
                  <Icon className="text-brand-gold-light" /> {text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 4-Step Planner */}
        <TripPlanner allPackages={await getPackages()} />

        {/* How It Works Reassurance Strip */}
        <section className="border-t border-brand-purple/10 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="text-center">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-purple">
                <LuCompass /> How it works
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-brand-ink sm:text-4xl">
                From idea to trailhead, <span className="italic text-brand-purple">effortlessly</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.num} className="rounded-3xl border border-brand-purple/10 bg-brand-mist p-7">
                  <span className="font-display text-4xl font-bold text-brand-purple/30">{s.num}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-brand-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
