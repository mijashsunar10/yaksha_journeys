import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft, LuCompass } from "react-icons/lu";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative isolate grid min-h-[85vh] place-items-center overflow-hidden bg-brand-ink px-5 py-32 text-center">
        <Image src="/images/trips/amadablam.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-brand-ink/70 to-brand-purple-dark/50" />
        <div className="max-w-xl">
          <p className="font-display text-8xl font-bold text-gold-gradient sm:text-9xl">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">Looks like you&apos;ve gone off trail</h1>
          <p className="mt-4 text-white/75">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on the right path.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-purple-light px-7 py-3.5 text-sm font-bold text-white shadow-lg"
            >
              <LuArrowLeft /> Back to home
            </Link>
            <Link
              href="/trekking"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-brand-ink"
            >
              <LuCompass /> Browse trips
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
