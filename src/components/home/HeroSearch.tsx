"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { LuArrowRight, LuClock, LuSearch } from "react-icons/lu";
import type { PackageItem } from "@/data/catalog";

export type SearchItem = Pick<PackageItem, "slug" | "title" | "regionLabel" | "category" | "duration">;

/** Centered hero search: suggests matching trips while typing. */
export function HeroSearch({ packages }: { packages: SearchItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const listId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return packages
      .filter((t) => `${t.title} ${t.regionLabel} ${t.category}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query, packages]);

  const open = focused && query.trim().length > 0;

  return (
    <form
      role="search"
      action="#trips"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[0]) {
          router.push(`/trips/${results[0].slug}`);
        } else {
          document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" });
        }
      }}
      className="relative text-left"
    >
      <div className="flex items-center rounded-full border border-white/25 bg-white/95 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md transition-shadow focus-within:ring-4 focus-within:ring-brand-gold-light/40">
        <LuSearch className="ml-4 shrink-0 text-lg text-brand-purple" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Find the perfect trip for you"
          aria-label="Search trips"
          aria-controls={listId}
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[0.95rem] text-brand-ink placeholder:text-slate-500 focus:outline-none sm:text-base"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-blue px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90 sm:px-7"
        >
          <span className="hidden sm:inline">Search</span>
          <LuArrowRight className="sm:hidden" aria-hidden="true" />
          <span className="sr-only sm:hidden">Search</span>
        </button>
      </div>

      {open && (
        <ul
          id={listId}
          className="absolute inset-x-0 top-full z-20 mt-3 overflow-hidden rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-black/5"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-slate-500">No trips found. Try “Everest” or “Kailash”.</li>
          ) : (
            results.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/trips/${t.slug}`}
                  className="flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-brand-mist"
                >
                  <span>
                    <span className="block text-sm font-semibold text-brand-ink">{t.title}</span>
                    <span className="block text-xs text-slate-500">{t.regionLabel}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                    <LuClock aria-hidden="true" /> {t.duration}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  );
}
