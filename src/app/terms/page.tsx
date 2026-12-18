import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getSiteSettings } from "@/lib/public-data";

export const metadata: Metadata = { title: "Terms & Booking Conditions" };

// Template wording: confirm deposit and cancellation figures with the company before going live.
export default async function TermsPage() {
  const site = await getSiteSettings();
  return (
    <LegalPage
      title="Terms & Booking Conditions"
      crumb="Terms"
      updated="December 2026"
      sections={[
        {
          title: "Booking and deposit",
          body: [
            "A booking is confirmed once we receive your completed booking details and a deposit of 20% of the trip price. The balance is payable on arrival in Kathmandu, before the trip starts.",
            "Kailash Mansarovar Yatra bookings require passport copies at least 30 days before departure for permit and visa processing.",
          ],
        },
        {
          title: "Prices",
          body: [
            "Prices are per person in US dollars and include only the services listed under \"What's included\" for each trip. Permit fees, fuel and flight prices set by third parties may change, and we will tell you as early as possible if they do.",
          ],
        },
        {
          title: "Cancellation by you",
          body: [
            "Cancellations must be made in writing. More than 30 days before departure: deposit refunded minus bank charges. 15 to 30 days: 50% of the deposit retained. Less than 15 days: the deposit is non-refundable.",
            "Costs already paid to third parties, such as flights, visas and Tibet permits, cannot be refunded.",
          ],
        },
        {
          title: "Changes and cancellation by us",
          body: [
            "Mountain travel depends on weather, flight operations and government decisions. We may change routes or schedules for safety reasons. If we cancel a trip, you can choose an alternative date or a full refund of the money paid to us.",
            "Extra costs caused by events outside our control, such as flight delays, landslides or border closures, are the traveller's responsibility.",
          ],
        },
        {
          title: "Travel insurance and health",
          body: [
            "Travel insurance covering high-altitude trekking, medical treatment and helicopter evacuation is mandatory for all treks and the Kailash Yatra.",
            "You must tell us about any medical condition that may affect your trip. Guides may stop a traveller from continuing if their health is at risk.",
          ],
        },
        {
          title: "Contact",
          body: [`${site.name}, ${site.address}. Email: ${site.email} · Phone: ${site.phone}`],
        },
      ]}
    />
  );
}
