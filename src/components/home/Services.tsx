import type { IconType } from "react-icons";
import { LuArrowUpRight, LuFileCheck, LuLandmark, LuMountainSnow, LuPlane } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceKey } from "@/data/home";

function KailashIcon(props: { className?: string }) {
  // A simple sacred-peak mark: Kailash's pyramid over the lake.
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 17 12 4l9 13" />
      <path d="M9.5 8.5 12 11l2.5-2.5" />
      <path d="M2 20c2.5-1.3 4.5-1.3 7 0s4.5 1.3 7 0 4.5-1.3 6 0" />
    </svg>
  );
}

const icons: Record<ServiceKey, IconType | typeof KailashIcon> = {
  trekking: LuMountainSnow,
  tours: LuLandmark,
  kailash: KailashIcon,
  visa: LuFileCheck,
  flights: LuPlane,
};

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-purple/10 via-brand-blue/10 to-brand-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Everything for your journey, <span className="italic text-brand-purple">under one roof</span>
            </>
          }
          text="We're an inbound travel company in Kathmandu, bringing travellers from around the world to Nepal and Tibet, with every detail handled by one trusted team."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => {
            const Icon = icons[s.key];
            return (
              <Reveal as="li" key={s.key} delay={i * 90} className="h-full">
                <a
                  href={s.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_40px_-20px_rgba(20,11,36,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_60px_-20px_rgba(90,31,140,0.45)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-brand-purple via-brand-purple-dark to-brand-blue opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="relative flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-mist text-brand-purple transition-colors duration-500 group-hover:bg-white/15 group-hover:text-brand-gold-light">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-display text-sm font-bold text-slate-300 transition-colors group-hover:text-white/40">
                      0{i + 1}
                    </span>
                  </span>
                  <h3 className="relative mt-6 font-display text-xl font-bold text-brand-ink transition-colors group-hover:text-white">
                    {s.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-white/80">
                    {s.text}
                  </p>
                  <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue transition-colors group-hover:text-brand-gold-light">
                    Explore <LuArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
