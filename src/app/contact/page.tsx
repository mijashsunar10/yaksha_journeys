import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { LuChevronRight, LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { PlanTrip } from "@/components/home/PlanTrip";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { site as siteDefaults, waLink } from "@/lib/site";
import { getSiteSettings } from "@/lib/public-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteDefaults.name} in Kathmandu for custom Nepal treks, tour packages, Kailash Yatra permits, and travel advice.`,
};

export default async function ContactPage() {
  const site = await getSiteSettings();
  return (
    <>
      <Navbar />
      <main className="bg-brand-mist">
        {/* Scenic Hero Banner */}
        <section className="relative isolate overflow-hidden bg-brand-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
          <Image
            src="/images/trips/kathmandu.webp"
            alt="Kathmandu valley heritage skyline"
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
              <span className="text-brand-gold-light">Contact</span>
            </nav>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Speak directly with our travel planners in Kathmandu. Whether you want a custom itinerary, permit advice or
              group pricing, we reply within 24 hours.
            </p>
          </div>
        </section>

        {/* Direct Contact Info Cards */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: LuPhone,
                title: "Call Us",
                value: site.phone,
                note: "Direct Kathmandu desk",
                href: `tel:${site.phone.replace(/[^\d+]/g, "")}`,
              },
              {
                icon: FaWhatsapp,
                title: "WhatsApp",
                value: "Chat Instantly",
                note: "Fastest reply, 7 days a week",
                href: waLink(site.whatsapp, "Hi Yaksha Journeys! I have a question about a trip."),
                external: true,
              },
              {
                icon: LuMail,
                title: "Email",
                value: site.email,
                note: "Detailed quotes & itineraries",
                href: `mailto:${site.email}`,
              },
              {
                icon: LuMapPin,
                title: "Visit Office",
                value: site.address,
                note: site.hours,
              },
            ].map(({ icon: Icon, title, value, note, href, external }) => (
              <div
                key={title}
                className="rounded-3xl border border-brand-purple/12 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(90,31,140,0.14)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-purple-light text-xl text-white shadow-md shadow-brand-purple/25">
                  <Icon aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{title}</p>
                {href ? (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="mt-1 block break-words text-lg font-bold text-brand-purple-dark transition-colors hover:text-brand-purple"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-bold text-brand-purple-dark">{value}</p>
                )}
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                  {title === "Visit Office" && <LuClock className="h-3.5 w-3.5 text-brand-purple" />}
                  {note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full Enquiry Form */}
        <PlanTrip source="Contact page form" />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
