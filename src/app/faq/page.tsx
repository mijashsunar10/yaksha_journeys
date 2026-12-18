import type { Metadata } from "next";
import { PlanTrip } from "@/components/home/PlanTrip";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { FaqList } from "@/components/ui/FaqList";
import { categoryFaqs, generalFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about booking, visas, fitness, altitude and the Kailash Mansarovar Yatra.",
};

const groups = [
  { title: "Booking & travel", items: generalFaqs },
  { title: "Trekking in Nepal", items: categoryFaqs.trekking },
  { title: "Nepal tours", items: categoryFaqs["nepal-tours"] },
  { title: "Kailash Mansarovar Yatra", items: categoryFaqs["kailash-yatra"] },
];

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-mist">
        <PageHero
          title="Frequently Asked Questions"
          crumb="FAQ"
          text="Everything you need to know before you travel. Can't find your answer? Message us and a real person will reply."
        />
        <section className="mx-auto max-w-4xl space-y-12 px-5 py-14 sm:px-8 sm:py-20">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="mb-5 font-display text-3xl font-bold text-brand-ink">{g.title}</h2>
              <FaqList items={g.items} />
            </div>
          ))}
        </section>
        <PlanTrip source="FAQ page form" />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
