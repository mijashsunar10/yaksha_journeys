import Image from "next/image";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

/** Shared dark banner used at the top of inner pages. */
export function PageHero({
  title,
  crumb,
  text,
  image = "/images/trips/prayerflags.webp",
}: {
  title: string;
  crumb: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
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
          <span className="text-brand-gold-light">{crumb}</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>}
      </div>
    </section>
  );
}
