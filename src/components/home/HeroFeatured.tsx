"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { trips } from "@/data/home";

const featured = ["everest-base-camp-trek", "kailash-mansarovar-yatra-overland", "annapurna-base-camp-trek"]
  .map((slug) => trips.find((t) => t.slug === slug)!)
  .filter(Boolean);

const INTERVAL = 6000;

/** Clear-glass card in the hero that cycles through signature journeys. */
export function HeroFeatured() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % featured.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, paused]);

  const trip = featured[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full max-w-[23rem] overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/[0.14] via-white/[0.05] to-white/[0.02] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.35)] backdrop-blur-md backdrop-saturate-150"
    >
      {/* soft light sheen across the glass */}
      <div className="pointer-events-none absolute -left-1/3 -top-1/2 h-full w-[140%] rotate-12 bg-gradient-to-b from-white/15 to-transparent" />

      {/* header */}
      <div className="relative flex items-center justify-between px-2 pb-3 pt-1 text-white">
        <span className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.25em] text-white/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-gold-light" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-brand-gold-light" />
          </span>
          Featured journey
        </span>
        <span className="font-display text-sm font-semibold tabular-nums">
          0{active + 1}
          <span className="text-white/40"> / 0{featured.length}</span>
        </span>
      </div>

      <a href="#trips" className="group relative block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem] ring-1 ring-white/15">
          {featured.map((t, i) => (
            <Image
              key={t.slug}
              src={t.image}
              alt={t.title}
              fill
              sizes="368px"
              className={`object-cover transition-opacity duration-[1.2s] ease-out ${
                i === active ? "animate-[slow-zoom_7s_ease-out_forwards] opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
          <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-brand-ink shadow-lg transition-transform duration-300 group-hover:rotate-45">
            <LuArrowUpRight />
          </span>
          <span
            key={`r-${trip.slug}`}
            className="absolute bottom-3.5 left-4 animate-[fade-up_0.6s_ease-out_both] text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/90"
          >
            {trip.region}
          </span>
        </div>

        <div key={trip.slug} className="animate-[fade-up_0.6s_ease-out_both] px-2 pt-4 text-white">
          <h3 className="font-display text-[1.6rem] font-semibold leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
            {trip.title}
          </h3>

          {/* stats, split by hairlines */}
          <dl className="mt-4 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-3 text-center">
            <div>
              <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/55">Duration</dt>
              <dd className="mt-1 font-display text-base font-semibold">{trip.days} days</dd>
            </div>
            <div>
              <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/55">Max alt.</dt>
              <dd className="mt-1 font-display text-base font-semibold">{trip.maxAltitude ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/55">From</dt>
              <dd className="mt-1 font-display text-base font-semibold text-brand-gold-light">
                ${trip.priceFrom.toLocaleString("en-US")}
              </dd>
            </div>
          </dl>
        </div>
      </a>

      {/* progress indicators */}
      <div className="relative mt-4 flex gap-2 px-2 pb-1.5">
        {featured.map((t, i) => (
          <button
            key={t.slug}
            type="button"
            aria-label={`Show ${t.title}`}
            onClick={() => setActive(i)}
            className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20"
          >
            {i === active && (
              <span
                key={`${active}-${paused}`}
                className="absolute inset-y-0 left-0 rounded-full bg-brand-gold-light"
                style={{
                  width: paused ? "100%" : undefined,
                  animation: paused ? undefined : `progress ${INTERVAL}ms linear forwards`,
                }}
              />
            )}
            {i < active && <span className="absolute inset-0 bg-white/60" />}
          </button>
        ))}
      </div>
    </div>
  );
}
