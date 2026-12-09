"use client";

import { useState, type FormEvent } from "react";
import { LuArrowRight, LuCalendarDays, LuChevronDown, LuCompass, LuMapPin } from "react-icons/lu";
import type { TripCategory } from "@/data/home";

export const TRIP_FILTER_EVENT = "yj:trip-filter";
export type TripFilterDetail = { category: "all" | TripCategory; maxDays?: number };

const fields = [
  {
    name: "destination",
    label: "Where to",
    icon: LuMapPin,
    options: [
      ["any", "Nepal & Tibet"],
      ["nepal", "Nepal"],
      ["tibet", "Tibet (Kailash)"],
    ],
  },
  {
    name: "activity",
    label: "Experience",
    icon: LuCompass,
    options: [
      ["all", "All experiences"],
      ["trekking", "Trekking"],
      ["tours", "Tours & holidays"],
      ["kailash", "Kailash Mansarovar Yatra"],
    ],
  },
  {
    name: "duration",
    label: "Duration",
    icon: LuCalendarDays,
    options: [
      ["any", "Any length"],
      ["5", "Up to 5 days"],
      ["10", "Up to 10 days"],
      ["99", "10+ days"],
    ],
  },
] as const;

/** Search bar docked under the hero. Filters the trips section and scrolls to it. */
export function TripFinder() {
  const [values, setValues] = useState({ destination: "any", activity: "all", duration: "any" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    let category = values.activity as TripFilterDetail["category"];
    if (values.destination === "tibet") category = "kailash";
    const maxDays = values.duration === "any" ? undefined : Number(values.duration);
    window.dispatchEvent(new CustomEvent<TripFilterDetail>(TRIP_FILTER_EVENT, { detail: { category, maxDays } }));
    document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="find" className="relative z-20 -mt-14 px-5 sm:px-10">
      <form
        onSubmit={submit}
        className="mx-auto grid max-w-5xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-30px_rgba(20,11,36,0.45)] ring-1 ring-black/5 md:grid-cols-[1fr_1fr_1fr_auto] md:rounded-full"
      >
        {fields.map(({ name, label, icon: Icon, options }, i) => (
          <label
            key={name}
            className={`group relative flex cursor-pointer items-center gap-4 px-7 py-5 transition-colors hover:bg-brand-mist/70 ${
              i > 0 ? "border-t border-slate-100 md:border-l md:border-t-0" : ""
            }`}
          >
            <Icon className="shrink-0 text-xl text-brand-gold" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-slate-400">{label}</span>
              <select
                name={name}
                value={values[name]}
                onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
                className="mt-0.5 w-full cursor-pointer appearance-none truncate bg-transparent pr-5 text-[0.95rem] font-semibold text-brand-ink outline-none"
              >
                {options.map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
            </span>
            <LuChevronDown className="pointer-events-none absolute right-6 text-slate-400" />
          </label>
        ))}
        <div className="p-2">
          <button
            type="submit"
            className="flex h-full w-full items-center justify-center gap-3 rounded-[1.25rem] bg-brand-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-purple md:rounded-full"
          >
            Search <LuArrowRight />
          </button>
        </div>
      </form>
    </div>
  );
}
