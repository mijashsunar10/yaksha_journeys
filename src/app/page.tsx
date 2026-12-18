import { Experiences } from "@/components/home/Experiences";
import { Explore } from "@/components/home/Explore";
import { Hero } from "@/components/home/Hero";
import { HomePackages } from "@/components/home/HomePackages";
import { PlanTrip } from "@/components/home/PlanTrip";
import { Testimonials } from "@/components/home/Testimonials";
import { VisaFlights } from "@/components/home/VisaFlights";
import { WhyUs } from "@/components/home/WhyUs";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experiences />
        <Explore />
        <HomePackages />
        <WhyUs />
        <VisaFlights />
        <Testimonials />
        <PlanTrip source="Home page form" />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
