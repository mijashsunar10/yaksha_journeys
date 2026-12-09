import Image from "next/image";
import Link from "next/link";
import { LuCalendar, LuMountain, LuRoute, LuSearch } from "react-icons/lu";
import type { PackageItem } from "@/data/catalog";

/**
 * Clean elevated trip card styled with Yaksha Journeys' royal purple logo palette:
 * rounded top photo, deep purple title, three floating icon-detail pills,
 * and a full-width purple gradient "View Details" button.
 */
export function PackageCard({ item }: { item: PackageItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-white shadow-[0_10px_35px_-10px_rgba(90,31,140,0.14)] ring-1 ring-brand-purple/12 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(90,31,140,0.28)]">
      {/* Top Photo */}
      <Link
        href={`/trips/${item.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-brand-ink"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/30 via-transparent to-transparent" />
        {item.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-brand-purple-dark shadow-sm backdrop-blur">
            {item.badge}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-[1.22rem] font-bold leading-snug tracking-tight text-brand-purple-dark transition-colors group-hover:text-brand-purple sm:text-[1.3rem]">
          <Link href={`/trips/${item.slug}`}>{item.title}</Link>
        </h3>

        {/* Three Stacked Info Rows */}
        <ul className="mt-4 flex-1 space-y-2.5">
          <li className="flex items-center gap-3 rounded-xl border border-brand-purple/10 bg-white px-4 py-3 text-[0.92rem] text-slate-700 shadow-[0_3px_12px_rgba(90,31,140,0.06)]">
            <LuCalendar className="h-[1.15rem] w-[1.15rem] shrink-0 text-brand-purple" aria-hidden="true" />
            <span>
              <span className="font-semibold text-brand-ink">Duration:</span> {item.duration}
            </span>
          </li>
          <li className="flex items-center gap-3 rounded-xl border border-brand-purple/10 bg-white px-4 py-3 text-[0.92rem] text-slate-700 shadow-[0_3px_12px_rgba(90,31,140,0.06)]">
            <LuMountain className="h-[1.15rem] w-[1.15rem] shrink-0 text-brand-purple" aria-hidden="true" />
            <span>
              <span className="font-semibold text-brand-ink">{item.ascentLabel ?? "Ascent"}:</span> {item.ascent}
            </span>
          </li>
          <li className="flex items-center gap-3 rounded-xl border border-brand-purple/10 bg-white px-4 py-3 text-[0.92rem] text-slate-700 shadow-[0_3px_12px_rgba(90,31,140,0.06)]">
            <LuRoute className="h-[1.15rem] w-[1.15rem] shrink-0 text-brand-purple" aria-hidden="true" />
            <span>
              <span className="font-semibold text-brand-ink">{item.distanceLabel ?? "Distance"}:</span> {item.distance}
            </span>
          </li>
        </ul>

        {/* Full-Width Royal Purple CTA */}
        <Link
          href={`/trips/${item.slug}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-purple-light px-5 py-3.5 text-[0.95rem] font-bold text-white shadow-[0_8px_20px_-6px_rgba(90,31,140,0.6)] transition-all duration-300 hover:from-brand-purple-dark hover:to-brand-purple hover:shadow-[0_12px_26px_-6px_rgba(90,31,140,0.75)]"
        >
          <LuSearch className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
          View Details
        </Link>
      </div>
    </article>
  );
}
