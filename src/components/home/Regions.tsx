import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { regions } from "@/data/home";

// Bento layout on 4 columns: Everest is tall, Annapurna is wide, the rest are single tiles.
const layout = ["sm:row-span-2", "sm:col-span-2", "", "", "", ""];

export function Regions() {
  return (
    <section id="destinations" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Explore by region"
          title={
            <>
              From jungle floor to <span className="italic text-brand-purple">the roof of the world</span>
            </>
          }
          text="Nepal rises from 60 m to 8,849 m in under 200 km. Pick a region and we'll show you its best-kept trails."
        />

        <div className="mt-16 grid grid-flow-dense auto-rows-[240px] gap-5 sm:grid-cols-2 lg:auto-rows-[270px] lg:grid-cols-4">
          {regions.map((r, i) => (
            <Reveal key={r.name} delay={i * 70} className={`${layout[i]} h-full`}>
              <a
                href="#trips"
                className="group relative block h-full overflow-hidden rounded-[1.75rem] bg-brand-ink"
              >
                <Image
                  src={r.image}
                  alt={`${r.name} region`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/10 to-transparent transition-opacity group-hover:opacity-90" />
                <span className="absolute right-5 top-5 grid h-10 w-10 -translate-y-2 place-items-center rounded-full bg-white text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <LuArrowUpRight />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-6">
                  <span className="block font-display text-2xl font-bold text-white sm:text-3xl">{r.name}</span>
                  <span className="mt-1 flex items-center justify-between text-sm text-white/75">
                    {r.sub}
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {r.trips} trips
                    </span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
