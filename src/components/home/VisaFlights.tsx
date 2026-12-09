import { LuArrowRight, LuFileCheck, LuPlane, LuPlaneLanding, LuStamp } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  {
    icon: LuFileCheck,
    title: "Nepal visa guidance",
    text: "Visa-on-arrival or online application, with the right documents and an invitation letter when needed.",
  },
  {
    icon: LuStamp,
    title: "Tibet permits & China group visa",
    text: "Required for Kailash Mansarovar, and handled entirely by our Tibet team.",
  },
  {
    icon: LuPlane,
    title: "International air tickets",
    text: "Competitive fares into Kathmandu from Europe, America, Australia, India and beyond.",
  },
  {
    icon: LuPlaneLanding,
    title: "Domestic flights & pickups",
    text: "Lukla, Pokhara and Simikot flights, plus a warm welcome at the airport.",
  },
];

/** A stylised boarding pass, purely decorative. */
function BoardingPass() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-brand-purple/30 via-brand-blue/20 to-brand-gold/30 blur-2xl" />
      <div className="relative rotate-[-3deg] animate-float overflow-hidden rounded-[1.75rem] bg-white shadow-2xl ring-1 ring-black/5">
        <div className="flex items-center justify-between bg-gradient-to-r from-brand-purple to-brand-blue px-7 py-5 text-white">
          <span className="font-display text-lg font-bold">Yaksha Journeys</span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Boarding pass</span>
        </div>
        <div className="px-7 py-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">From</p>
              <p className="font-display text-4xl font-bold text-brand-ink">YOU</p>
              <p className="text-xs text-slate-500">Anywhere in the world</p>
            </div>
            <div className="flex flex-1 items-center px-4 text-brand-gold">
              <span className="h-px flex-1 border-t-2 border-dashed border-slate-200" />
              <LuPlane className="mx-2 text-2xl" />
              <span className="h-px flex-1 border-t-2 border-dashed border-slate-200" />
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">To</p>
              <p className="font-display text-4xl font-bold text-brand-purple">KTM</p>
              <p className="text-xs text-slate-500">Kathmandu, Nepal</p>
            </div>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6 text-sm">
            {[
              ["Passenger", "Adventurer"],
              ["Seat", "Window · Himalaya"],
              ["Gate", "Arrivals"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-slate-400">{k}</p>
                <p className="mt-1 font-bold text-brand-ink">{v}</p>
              </div>
            ))}
          </div>
        </div>
        {/* perforation */}
        <div className="relative flex items-center">
          <span className="absolute -left-4 h-8 w-8 rounded-full bg-brand-mist" />
          <span className="mx-6 h-px flex-1 border-t-2 border-dashed border-slate-200" />
          <span className="absolute -right-4 h-8 w-8 rounded-full bg-brand-mist" />
        </div>
        <div className="flex items-center justify-between px-7 py-5">
          <div className="flex h-10 items-end gap-[3px]" aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} className="w-[2px] bg-brand-ink" style={{ height: `${40 + ((i * 37) % 60)}%` }} />
            ))}
          </div>
          <span className="rotate-[-8deg] rounded-lg border-2 border-emerald-500 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
            Visa ready
          </span>
        </div>
      </div>
    </div>
  );
}

export function VisaFlights() {
  return (
    <section id="visa-flights" className="relative overflow-hidden bg-brand-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Visa & air tickets"
            title={
              <>
                Flying in from abroad? <span className="italic text-brand-purple">We&apos;ve got the paperwork.</span>
              </>
            }
            text="Planning a Himalayan trip shouldn't start with a headache. Tell us where you're flying from, and we'll handle the rest, before you even pack."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {items.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-xl text-brand-blue shadow-sm">
                  <Icon />
                </span>
                <span>
                  <span className="block font-bold text-brand-ink">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={300}>
            <a
              href="#plan"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-ink px-7 py-4 font-bold text-white transition-colors hover:bg-brand-purple"
            >
              Get visa & flight help <LuArrowRight />
            </a>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <BoardingPass />
        </Reveal>
      </div>
    </section>
  );
}
