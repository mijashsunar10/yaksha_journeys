import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuChevronRight } from "react-icons/lu";
import { About } from "@/components/home/About";
import { WhyUs } from "@/components/home/WhyUs";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}, our Kathmandu-based Himalayan guides, safety standards, and why travellers trust us across Nepal and Tibet.`,
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Scenic Hero Banner */}
        <section className="relative isolate overflow-hidden bg-brand-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
          <Image
            src="/images/trips/prayerflags.webp"
            alt="Himalayan prayer flags along a mountain pass"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-brand-purple-dark/45" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75">
              <Link href="/" className="transition-colors hover:text-brand-gold-light">
                Home
              </Link>
              <LuChevronRight className="text-white/45" aria-hidden="true" />
              <span className="text-brand-gold-light">About Us</span>
            </nav>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              About {site.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Local Kathmandu mountaineers, cultural storytellers and travel planners dedicated to safe, deeply personal
              journeys across Nepal and sacred Tibet.
            </p>
          </div>
        </section>

        <About />
        <WhyUs />

        {/* Bottom CTA Strip */}
        <section className="bg-brand-mist py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-purple">Ready when you are</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand-ink sm:text-5xl">
              Let&apos;s craft your next <span className="italic text-brand-purple">Himalayan story</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              Browse our curated treks, tours and Kailash packages, or speak directly with our team in Thamel for a
              tailor-made plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/trekking"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-purple-light px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-purple/25 transition-all hover:from-brand-purple-dark hover:to-brand-purple"
              >
                Explore Packages <LuArrowRight />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-purple bg-white px-7 py-3.5 text-sm font-bold text-brand-purple-dark transition-colors hover:bg-brand-purple hover:text-white"
              >
                Contact Our Team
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
