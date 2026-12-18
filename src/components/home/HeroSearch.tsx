"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { LuArrowRight, LuClock, LuSearch } from "react-icons/lu";

import type { SearchItem } from "@/lib/search-pages";

/** 3 = title starts with query, 2 = a word starts with it, 1 = contained anywhere, 0 = no match. */
function score(item: SearchItem, q: string) {
  const title = item.title.toLowerCase();
  const all = `${title} ${item.subtitle} ${item.keywords ?? ""}`.toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.every((w) => all.includes(w))) return 0;
  if (title.startsWith(q)) return 3;
  const wordStart = (text: string) => words.every((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(text));
  if (wordStart(title)) return 2.5;
  if (wordStart(all)) return 2;
  return 1;
}

/** Centered hero search: suggests matching trips, sections and pages while typing. */
export function HeroSearch({ packages }: { packages: SearchItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const listId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const kindOrder = { Page: 0, Section: 1, Trip: 2 };
    return packages
      .map((item) => ({ item, s: score(item, q) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s || kindOrder[a.item.kind] - kindOrder[b.item.kind])
      .slice(0, 8)
      .map((r) => r.item);
  }, [query, packages]);

  const open = focused && query.trim().length > 0;

  return (
    <form
      role="search"
      action="#trips"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[0]) {
          router.push(results[0].href);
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
          onBlur={() => setFocused(false)}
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
          // Keep the input focused while a result is pressed, so the list doesn't vanish before the click lands.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full z-20 mt-3 max-h-[min(22rem,32svh)] overflow-y-auto rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-black/5"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-slate-500">No trips found. Try “Everest”, “Kailash” or “Heli”.</li>
          ) : (
            results.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  onClick={() => setFocused(false)}
                  className="flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-brand-mist"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-brand-ink">{t.title}</span>
                    <span className="block truncate text-xs text-slate-500">{t.subtitle}</span>
                  </span>
                  {t.meta ? (
                    <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                      <LuClock aria-hidden="true" /> {t.meta}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-brand-purple/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-purple">
                      {t.kind === "Section" ? "Section" : "Go to page"}
                    </span>
                  )}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  );
}
