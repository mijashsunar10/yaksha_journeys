import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getSiteSettings } from "@/lib/public-data";

export const metadata: Metadata = { title: "Privacy Policy" };

// Template wording: have it reviewed before going live.
export default async function PrivacyPage() {
  const site = await getSiteSettings();
  return (
    <LegalPage
      title="Privacy Policy"
      crumb="Privacy"
      updated="December 2026"
      sections={[
        {
          title: "Information we collect",
          body: [
            "When you send an enquiry or book a trip we collect the details you give us, such as your name, email, phone or WhatsApp number, country, travel dates and any notes about your trip.",
            "For bookings we may also need passport details, insurance information and dietary or medical notes so we can arrange permits, visas and a safe journey.",
          ],
        },
        {
          title: "How we use it",
          body: [
            "We use your information only to reply to you, plan and operate your trip, apply for permits and visas, and book flights and accommodation on your behalf.",
            "We do not sell your personal data or send marketing messages unless you ask us to.",
          ],
        },
        {
          title: "Sharing with partners",
          body: [
            "We share only what is necessary with the hotels, airlines, government permit offices and local partners involved in your trip.",
          ],
        },
        {
          title: "Storage and security",
          body: [
            "Your details are kept securely and only for as long as needed for your trip and our legal and accounting obligations.",
          ],
        },
        {
          title: "Your rights",
          body: [
            `You can ask to see, correct or delete the personal data we hold about you at any time by emailing ${site.email}.`,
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
