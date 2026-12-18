"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  LuCheck,
  LuCircleCheck,
  LuCompass,
  LuCopy,
  LuMail,
  LuMinus,
  LuMountain,
  LuPlus,
  LuSparkles,
} from "react-icons/lu";
import type { CategoryKey, PackageItem } from "@/data/catalog";
import { waLink } from "@/lib/site";
import { useSite } from "@/components/SiteProvider";

type JourneyKey = CategoryKey | "custom";
type DurationKey = "short" | "classic" | "expedition" | "grand";
type StyleKey = "Standard" | "Comfort" | "Luxury";

const journeys: { key: JourneyKey; title: string; sub: string; image: string; regions: string[] }[] = [
  {
    key: "trekking",
    title: "Trekking",
    sub: "Everest, Annapurna, Langtang…",
    image: "/images/trips/everest.webp",
    regions: ["Not sure yet", "Everest", "Annapurna", "Langtang", "Manaslu", "Gokyo Lakes"],
  },
  {
    key: "nepal-tours",
    title: "Nepal Tours",
    sub: "Kathmandu, Pokhara, Chitwan",
    image: "/images/trips/pokhara.webp",
    regions: ["Not sure yet", "Kathmandu", "Pokhara", "Chitwan Safari", "Family Holiday"],
  },
  {
    key: "kailash-yatra",
    title: "Kailash Yatra",
    sub: "Overland or Helicopter",
    image: "/images/trips/kailash.webp",
    regions: ["Overland via Kerung", "Helicopter via Simikot", "Private Family Yatra"],
  },
  {
    key: "custom",
    title: "Mix / Custom",
    sub: "Combine trek + tour + safari",
    image: "/images/trips/annapurna.webp",
    regions: ["Trek + Pokhara", "Culture + Chitwan", "Nepal + Tibet", "Honeymoon / Luxury"],
  },
];

const durations: { key: DurationKey; label: string; min: number; max: number; mid: number }[] = [
  { key: "short", label: "3 – 5 Days", min: 1, max: 6, mid: 4 },
  { key: "classic", label: "6 – 10 Days", min: 6, max: 11, mid: 8 },
  { key: "expedition", label: "11 – 15 Days", min: 11, max: 16, mid: 13 },
  { key: "grand", label: "16+ Days", min: 16, max: 30, mid: 18 },
];

const styleRates: Record<StyleKey, number> = {
  Standard: 85,
  Comfort: 145,
  Luxury: 280,
};

const seasons = ["Flexible", "Spring (Mar–May)", "Autumn (Sep–Nov)", "Winter (Dec–Feb)", "Summer (Jun–Aug)"];

const quickExtras = ["Visa / Permits", "Air Tickets", "Private Guide", "Pure Veg Meals", "Helicopter Upgrade"];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-slate-400 focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10";

const pill = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition cursor-pointer ${
    on
      ? "border-brand-purple bg-brand-purple text-white shadow-sm"
      : "border-slate-200 bg-white text-slate-600 hover:border-brand-purple hover:text-brand-purple"
  }`;

export function TripPlanner({ allPackages }: { allPackages: PackageItem[] }) {
  const site = useSite();
  const [journey, setJourney] = useState<JourneyKey>("trekking");
  const [region, setRegion] = useState("Not sure yet");
  const [duration, setDuration] = useState<DurationKey>("classic");
  const [travellers, setTravellers] = useState(2);
  const [style, setStyle] = useState<StyleKey>("Comfort");
  const [season, setSeason] = useState("Flexible");
  const [extras, setExtras] = useState<string[]>(["Private Guide"]);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeJourney = journeys.find((j) => j.key === journey)!;
  const activeDuration = durations.find((d) => d.key === duration)!;

  const pickJourney = (key: JourneyKey) => {
    setJourney(key);
    const next = journeys.find((j) => j.key === key)!;
    setRegion(next.regions[0]);
    if (key === "kailash-yatra") setDuration("expedition");
  };

  const toggleExtra = (item: string) =>
    setExtras((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const estimate = useMemo(() => {
    const kailashBoost = journey === "kailash-yatra" ? 1.55 : 1;
    const groupFactor = travellers >= 4 ? 0.9 : travellers === 1 ? 1.15 : 1;
    const base = activeDuration.mid * styleRates[style] * kailashBoost * groupFactor;
    return {
      low: Math.round((base * 0.88) / 50) * 50,
      high: Math.round((base * 1.18) / 50) * 50,
    };
  }, [journey, activeDuration.mid, style, travellers]);

  const matchedPackages = useMemo(() => {
    return allPackages
      .map((p) => {
        let score = 0;
        if (journey === "custom") score += 2;
        else if (p.category === journey) score += 5;
        const r = region.toLowerCase();
        if (r && !r.includes("not sure")) {
          const kw = r.split(" ")[0];
          if (p.regionLabel.toLowerCase().includes(kw) || p.title.toLowerCase().includes(kw) || p.collectionSlug.includes(kw)) {
            score += 4;
          }
        }
        if (p.days >= activeDuration.min && p.days <= activeDuration.max) score += 2;
        return { p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.p);
  }, [allPackages, journey, region, activeDuration]);

  const buildBrief = () =>
    [
      `Hi ${site.name}! I'd like to plan a trip:`,
      `• Trip: ${activeJourney.title} (${region})`,
      `• Duration: ${activeDuration.label}`,
      `• People: ${travellers}`,
      `• Style: ${style}`,
      `• Season: ${season}`,
      extras.length ? `• Extras: ${extras.join(", ")}` : null,
      `• Est. budget: US$${estimate.low.toLocaleString()}–$${estimate.high.toLocaleString()}/person`,
      name ? `• Name: ${name}` : null,
      contact ? `• Email / WhatsApp: ${contact}` : null,
      notes ? `• Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const trimmedContact = contact.trim();
    const isEmail = trimmedContact.includes("@");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: isEmail ? trimmedContact : undefined,
          phone: isEmail ? undefined : trimmedContact,
          interests: [activeJourney.title, ...extras],
          trip: `${activeJourney.title} — ${region} (${activeDuration.label}, ${style})`,
          dates: season,
          travellers,
          message: buildBrief(),
          source: "Plan My Trip page",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: { code: string };
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Could not submit your trip plan. Please try again.");
        setSubmitting(false);
        return;
      }

      setRefCode(data.enquiry?.code ?? null);
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8">
        <div className="rounded-[2rem] border border-brand-purple/10 bg-white p-8 text-center shadow-xl sm:p-12" role="status">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-4xl text-emerald-500">
            <LuCircleCheck />
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold text-brand-ink sm:text-4xl">We&apos;ve got your plan!</h2>
          {refCode && (
            <p className="mt-2 inline-block rounded-full bg-brand-mist px-3.5 py-1 text-xs font-bold tracking-wider text-brand-purple">
              Reference: {refCode}
            </p>
          )}
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            Your custom trip plan has been saved for our Kathmandu team — we&apos;ll reply within 24 hours with a free
            itinerary. You can also message us directly on WhatsApp below.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={waLink(site.whatsapp, buildBrief())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-105"
            >
              <FaWhatsapp className="text-lg" /> Open WhatsApp
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`Trip Plan: ${activeJourney.title} (${region})`)}&body=${encodeURIComponent(buildBrief())}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-brand-purple-dark"
            >
              <LuMail /> Send by Email
            </a>
            <button
              type="button"
              onClick={copyBrief}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:border-brand-purple hover:text-brand-purple"
            >
              {copied ? <LuCheck className="text-emerald-600" /> : <LuCopy />}
              {copied ? "Copied!" : "Copy details"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-7 text-sm font-semibold text-brand-purple hover:underline"
          >
            ← Edit my trip plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.45fr_0.95fr] lg:items-start">
        {/* Left: One simple, scannable form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Trip Type */}
          <section className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-purple text-sm font-bold text-white">
                1
              </span>
              <h2 className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">Choose your trip</h2>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {journeys.map((j) => {
                const on = journey === j.key;
                return (
                  <button
                    key={j.key}
                    type="button"
                    onClick={() => pickJourney(j.key)}
                    className={`group relative overflow-hidden rounded-2xl border-2 text-left transition ${
                      on ? "border-brand-purple shadow-md shadow-brand-purple/20" : "border-slate-100 hover:border-brand-purple/40"
                    }`}
                  >
                    <div className="relative h-28 w-full bg-brand-ink">
                      <Image
                        src={j.image}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/35 to-transparent" />
                      {on && (
                        <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-brand-gold-light text-brand-ink">
                          <LuCheck className="text-xs" />
                        </span>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                        <p className="font-bold leading-tight">{j.title}</p>
                        <p className="mt-0.5 truncate text-[0.68rem] text-white/75">{j.sub}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Region / Route</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeJourney.regions.map((r) => (
                  <button key={r} type="button" onClick={() => setRegion(r)} className={pill(region === r)}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Quick Preferences */}
          <section className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-purple text-sm font-bold text-white">
                2
              </span>
              <h2 className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">Quick preferences</h2>
            </div>

            <div className="mt-6 space-y-6">
              <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">How many days?</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {durations.map((d) => (
                      <button key={d.key} type="button" onClick={() => setDuration(d.key)} className={pill(duration === d.key)}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">People</p>
                  <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-brand-mist px-2 py-1.5">
                    <button
                      type="button"
                      onClick={() => setTravellers((n) => Math.max(1, n - 1))}
                      aria-label="Fewer people"
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-ink shadow-sm hover:bg-brand-purple hover:text-white"
                    >
                      <LuMinus className="text-sm" />
                    </button>
                    <span className="min-w-6 text-center text-base font-bold text-brand-ink">{travellers}</span>
                    <button
                      type="button"
                      onClick={() => setTravellers((n) => Math.min(30, n + 1))}
                      aria-label="More people"
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-ink shadow-sm hover:bg-brand-purple hover:text-white"
                    >
                      <LuPlus className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Comfort style</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {(["Standard", "Comfort", "Luxury"] as StyleKey[]).map((s) => (
                      <button key={s} type="button" onClick={() => setStyle(s)} className={pill(style === s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">When are you planning?</p>
                  <select value={season} onChange={(e) => setSeason(e.target.value)} className={`${inputClass} mt-2`}>
                    {seasons.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Need help with? (optional)</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {quickExtras.map((item) => {
                    const on = extras.includes(item);
                    return (
                      <button key={item} type="button" onClick={() => toggleExtra(item)} className={pill(on)}>
                        {on ? "✓ " : "+ "}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Contact & Send */}
          <section className="rounded-3xl border border-brand-purple/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-purple text-sm font-bold text-white">
                3
              </span>
              <h2 className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">Where should we send your plan?</h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Your name *"
                className={inputClass}
              />
              <input
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Email or WhatsApp number *"
                className={inputClass}
              />
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests? (dates, kids, budget, fitness… optional)"
                className={`${inputClass} resize-none sm:col-span-2`}
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={submitting}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-purple-light px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:from-brand-purple-dark hover:to-brand-purple disabled:opacity-60"
              >
                <LuSparkles className="text-base" /> {submitting ? "Saving your plan…" : "Submit Trip Plan"}
              </button>
              <a
                href={waLink(site.whatsapp, buildBrief())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:brightness-105"
              >
                <FaWhatsapp className="text-xl" /> WhatsApp
              </a>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              Free custom itinerary within 24 hours · No payment needed now.
            </p>
          </section>
        </form>

        {/* Right: Sticky Live Summary + Matching Trips */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-3xl bg-brand-ink p-6 text-white shadow-xl">
            <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-gold-light">
              <LuSparkles /> Your Trip Summary
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold">
              {activeJourney.title} · {region}
            </h3>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {[
                ["Duration", activeDuration.label],
                ["People", `${travellers} ${travellers === 1 ? "person" : "people"}`],
                ["Style", style],
                ["When", season.split(" ")[0]],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white/5 px-3.5 py-2.5 ring-1 ring-white/10">
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-wider text-white/45">{k}</dt>
                  <dd className="mt-0.5 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-2xl bg-gradient-to-r from-brand-purple/60 to-brand-blue/50 p-4 ring-1 ring-white/15">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold-light">Estimated Budget</p>
              <p className="mt-1 font-display text-3xl font-bold">
                US${estimate.low.toLocaleString()} – ${estimate.high.toLocaleString()}
                <span className="ml-1 font-sans text-xs font-normal text-white/75">/ person</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-purple/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-purple">
                <LuCompass /> Ready-Made Matches
              </p>
              <Link href={journey === "custom" ? "/trekking" : `/${journey}`} className="text-xs font-bold text-slate-400 hover:text-brand-purple">
                All trips →
              </Link>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {matchedPackages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/trips/${p.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-100 p-2 transition hover:border-brand-purple/30 hover:bg-brand-mist/60"
                  >
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-brand-ink group-hover:text-brand-purple">{p.title}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <LuMountain className="text-brand-purple" /> {p.duration} ·{" "}
                        <span className="font-semibold text-brand-purple-dark">{p.priceFrom > 0 ? `US$${p.priceFrom.toLocaleString()}` : "On request"}</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
