import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";

// Our three main journeys, shown as alternating photo / story rows.
const experiences = [
  {
    id: "trekking",
    label: "Trekking",
    title: "Trekking in Nepal",
    accent: "walk among giants",
    text: "From the teahouse trails of Everest and Annapurna to the quiet valleys of Langtang and Manaslu, we lead treks for every pace: short hikes of a few days or three weeks across high passes. Our local guides know every village, every viewpoint and every safe turnaround.",
    tags: ["Everest", "Annapurna", "Langtang", "Manaslu"],
    image: "/images/trips/amadablam.webp",
    alt: "Ama Dablam above the Khumbu valley",
    cta: "View trekking packages",
    href: "/trekking",
  },
  {
    id: "tours",
    label: "Nepal Tours",
    title: "Tours across Nepal",
    accent: "temples, lakes & jungle",
    text: "Walk the living heritage squares of Kathmandu, Patan and Bhaktapur, slow down by the lakeside in Pokhara, and look for rhinos in Chitwan. Private or small-group tours, shaped around your days, your family and your budget.",
    tags: ["Kathmandu", "Pokhara", "Chitwan", "Lumbini"],
    image: "/images/trips/bhaktapur.webp",
    alt: "Pagoda temples of Bhaktapur Durbar Square",
    cta: "View Nepal tours",
    href: "/nepal-tours",
  },
  {
    id: "kailash",
    label: "Kailash Yatra",
    title: "Kailash Mansarovar Yatra",
    accent: "the sacred journey",
    text: "The pilgrimage of a lifetime to Mount Kailash and Lake Mansarovar in Tibet, by road via Kerung or by helicopter via Simikot. We handle the Tibet permits, the China group visa, acclimatisation and every meal, so you can focus on the parikrama.",
    tags: ["Overland", "Helicopter", "Parikrama", "Permits"],
    image: "/images/trips/kailash.webp",
    alt: "North face of Mount Kailash",
    cta: "View Kailash packages",
    href: "/kailash-yatra",
  },
] as const;

/** Alternating image / text rows for Trekking, Nepal Tours and Kailash Yatra. */
export function Experiences() {
  return (
    <section id="experiences" className="bg-white pb-16 pt-24 sm:pb-20 sm:pt-32">
      <div className="mx-auto flex max-w-[80rem] flex-col gap-20 px-5 sm:px-10 lg:gap-28">
        {experiences.map((e, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={e.id} id={e.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              {/* Photo */}
              <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-35px_rgba(20,11,36,0.55)]">
                  <Image
                    src={e.image}
                    alt={e.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/35 to-transparent" />
                </div>
              </Reveal>

              {/* Story */}
              <Reveal delay={120} className={flip ? "lg:order-1" : ""}>
                <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
                  <span className="font-display text-xl font-bold tracking-normal text-brand-purple">0{i + 1}</span>
                  <span className="h-px w-8 bg-current" />
                  {e.label}
                </p>
                <h2 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] text-brand-ink sm:text-5xl">
                  {e.title}
                  <em className="mt-1 block bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-[0.7em] text-transparent">
                    {e.accent}
                  </em>
                </h2>
                <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">{e.text}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-brand-purple/15 bg-brand-mist px-4 py-1.5 text-xs font-semibold text-brand-slate"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <Link
                  href={e.href}
                  className="group mt-9 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-ink transition-colors hover:text-brand-purple"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-purple to-brand-blue text-white transition-transform duration-300 group-hover:translate-x-1">
                    <LuArrowRight />
                  </span>
                  {e.cta}
                </Link>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}
