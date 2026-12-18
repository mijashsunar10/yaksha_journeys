import type { Metadata } from "next";
import { PlanTrip } from "@/components/home/PlanTrip";
import { VisaFlights } from "@/components/home/VisaFlights";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Visa & Air Tickets",
  description:
    "Nepal visa guidance, Tibet permits and China group visa for Kailash, plus international and domestic air tickets.",
};

export default function VisaFlightsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Visa & Air Tickets"
          crumb="Visa & Flights"
          image="/images/trips/kathmandu.webp"
          text="From your Nepal visa and Tibet permits to flights into Kathmandu and on to Lukla or Simikot, we handle the paperwork so you can focus on the journey."
        />
        <VisaFlights />
        <PlanTrip defaultInterests={["Air Tickets"]} source="Air tickets / visa form" />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
