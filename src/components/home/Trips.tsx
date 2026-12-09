"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { LuArrowRight, LuClock, LuGauge, LuMountain } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { tripTabs, trips, type Trip } from "@/data/home";
import { TRIP_FILTER_EVENT, type TripFilterDetail } from "./TripFinder";

const difficultyColor: Record<Trip["difficulty"], string> = {
  Easy: "bg-emerald-400",
  Moderate: "bg-brand-gold-light",
  Challenging: "bg-rose-400",
};

function TripCard({ trip, index }: { trip: Trip; index: number }) {
  return (
    <Reveal as="article" delay={(index % 4) * 80} className="h-full">
      <a
        href="#plan"
        className="group relative flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-brand-ink shadow-[0_20px_50px_-25px_rgba(20,11,36,0.6)]"
      >
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/30 to-transparent" />

        <span className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
          {trip.highlight ? (
            <span className="rounded-full bg-brand-gold-light px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-brand-ink">
              {trip.highlight}
            </span>
          ) : (
            <span />
          )}
          <span className="rounded-2xl bg-white/90 px-3 py-1.5 text-right leading-tight backdrop-blur">
            <span className="block text-[0.6rem] font-semibold uppercase tracking-wider text-slate-500">From</span>
            <span className="font-display text-lg font-bold text-brand-purple">US${trip.priceFrom.toLocaleString("en-US")}</span>
          </span>
        </span>

        <span className="relative p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">{trip.region}</span>
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-white">{trip.title}</h3>
          <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/85">
            <span className="flex items-center gap-1.5">
              <LuClock className="text-brand-gold-light" /> {trip.days} days
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${difficultyColor[trip.difficulty]}`} />
              <LuGauge className="sr-only" />
              {trip.difficulty}
            </span>
            {trip.maxAltitude && (
              <span className="flex items-center gap-1.5">
                <LuMountain className="text-brand-gold-light" /> {trip.maxAltitude}
              </span>
            )}
          </span>
          <span className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
            <span className="overflow-hidden">
              <span className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-sm font-bold text-white">
                Enquire about this trip
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gold-light text-brand-ink">
                  <LuArrowRight />
                </span>
              </span>
            </span>
          </span>
        </span>
      </a>
    </Reveal>
  );
}

export function Trips() {
  const [tab, setTab] = useState<TripFilterDetail["category"]>("all");
  const [maxDays, setMaxDays] = useState<number | undefined>();

  // The hero search bar sends its choice here.
  useEffect(() => {
    const onFilter = (e: Event) => {
      const { category, maxDays } = (e as CustomEvent<TripFilterDetail>).detail;
      setTab(category);
      setMaxDays(maxDays);
    };
    window.addEventListener(TRIP_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(TRIP_FILTER_EVENT, onFilter);
  }, []);

  const visible = useMemo(() => {
    let list = tab === "all" ? trips : trips.filter((t) => t.category === tab);
    if (maxDays === 99) list = list.filter((t) => t.days > 10);
    else if (maxDays) list = list.filter((t) => t.days <= maxDays);
    return tab === "all" && !maxDays ? list.slice(0, 8) : list;
  }, [tab, maxDays]);

  return (
    <section id="trips" className="bg-brand-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Handpicked adventures"
            title={
              <>
                Journeys our travellers <span className="italic text-brand-purple">can&apos;t stop</span> talking about
              </>
            }
          />
          <div role="tablist" aria-label="Trip type" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm [scrollbar-width:none]">
            {tripTabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => {
                  setTab(t.key);
                  setMaxDays(undefined);
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition-all sm:px-5 ${
                  tab === t.key
                    ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-md"
                    : "text-slate-600 hover:text-brand-purple"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {maxDays && (
          <p className="mt-8 text-sm font-medium text-slate-600">
            Showing trips {maxDays === 99 ? "longer than 10 days" : `up to ${maxDays} days`} ·{" "}
            <button onClick={() => setMaxDays(undefined)} className="font-bold text-brand-purple underline underline-offset-4">
              clear
            </button>
          </p>
        )}

        {visible.length > 0 ? (
          <div key={`${tab}-${maxDays}`} className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((trip, i) => (
              <TripCard key={trip.slug} trip={trip} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center">
            <p className="font-display text-2xl font-bold text-brand-ink">We&apos;ll build this one just for you.</p>
            <p className="mt-2 text-slate-600">No ready-made trip matches yet, but every journey we run is tailor-made.</p>
            <a href="#plan" className="mt-6 inline-block rounded-full bg-brand-purple px-6 py-3 font-bold text-white">
              Request a custom trip
            </a>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="text-slate-600">Don&apos;t see your perfect trip? Every itinerary can be customised.</p>
          <a
            href="#plan"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-purple px-6 py-3 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
          >
            Customise a trip <LuArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
