import Image from "next/image";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { kailashStops } from "@/data/home";

const included = [
  "Tibet travel permit & China group visa",
  "Oxygen cylinders & first-aid on every vehicle",
  "Pure vegetarian meals by our own cooks",
  "Experienced Yatra guides who speak Hindi & English",
];

const options = [
  { name: "Overland via Kerung", days: "14 days" },
  { name: "Helicopter via Simikot", days: "11 days" },
  { name: "From Lhasa", days: "15 days" },
];

export function Kailash() {
  return (
    <section id="kailash" className="relative isolate overflow-hidden bg-brand-ink py-24 text-white sm:py-32">
      <Image src="/images/trips/kailash.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[70%_center] opacity-80" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/80 to-brand-ink/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink/70 via-transparent to-brand-ink/40" />
      <div className="absolute -right-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-brand-gold/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">
              <span className="h-px w-8 bg-current" /> Signature journey · Tibet
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] text-balance sm:text-6xl">
              Kailash Mansarovar <span className="text-gold-gradient italic">Yatra</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Circle the most sacred mountain on Earth and bathe in the holy waters of Lake Mansarovar. Revered by
              Hindus, Buddhists, Jains and Bön followers, this pilgrimage deserves a team that cares as deeply as you
              do.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-gold-light text-brand-ink">
                    <LuCheck className="h-3 w-3" strokeWidth={4} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap gap-3">
              {options.map((o) => (
                <span key={o.name} className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 backdrop-blur">
                  <span className="block text-sm font-bold">{o.name}</span>
                  <span className="text-xs text-white/60">{o.days}</span>
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#plan"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-light px-7 py-4 font-bold text-brand-ink shadow-lg shadow-brand-gold/30 transition-transform hover:-translate-y-0.5"
              >
                Plan my Yatra <LuArrowRight />
              </a>
              <p className="text-sm text-white/60">
                Season: <span className="font-semibold text-white">May – September</span>
              </p>
            </div>
          </Reveal>
        </div>

        {/* Route timeline */}
        <Reveal delay={150}>
          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">The route</p>
            <ol className="relative mt-8 space-y-7">
              <span className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-brand-gold-light via-white/30 to-brand-gold-light" />
              {kailashStops.map((stop, i) => {
                const last = i === kailashStops.length - 1;
                return (
                  <li key={stop.name} className="relative flex items-start gap-5 pl-0">
                    <span
                      className={`relative z-10 mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                        last ? "bg-brand-gold-light" : "border-2 border-brand-gold-light bg-brand-ink"
                      }`}
                    >
                      {last && <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-gold-light" />}
                    </span>
                    <span className="flex flex-1 items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                      <span>
                        <span className="block font-display text-lg font-bold">{stop.name}</span>
                        <span className="text-sm text-white/60">{stop.note}</span>
                      </span>
                      <span className={`shrink-0 font-mono text-sm ${last ? "text-brand-gold-light" : "text-white/70"}`}>
                        {stop.alt}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-sm text-white/60">
              The 52 km parikrama around Mount Kailash takes three days on foot.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
