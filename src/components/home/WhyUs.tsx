import Image from "next/image";
import { LuHandCoins, LuHeadset, LuHeartHandshake, LuShieldCheck } from "react-icons/lu";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats } from "@/data/home";

const pillars = [
  {
    icon: LuShieldCheck,
    title: "Safety is our first step",
    text: "Licensed, first-aid trained guides, pulse-oximeter checks at altitude and clear evacuation plans on every trek.",
  },
  {
    icon: LuHandCoins,
    title: "Honest, all-inclusive pricing",
    text: "One clear price with permits, guides, porters and transfers included. No surprises on the trail.",
  },
  {
    icon: LuHeartHandshake,
    title: "Born in the mountains",
    text: "Our team grew up in these valleys. Your money stays with local guides, porters and teahouses.",
  },
  {
    icon: LuHeadset,
    title: "With you around the clock",
    text: "A real person on WhatsApp, 24/7, from your first question until you're safely home.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Yaksha Journeys"
          title={
            <>
              In legend, the Yaksha guards the mountains.{" "}
              <span className="italic text-brand-purple">We guard your journey.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {/* Feature image tile */}
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[2rem] lg:col-span-2 lg:row-span-2">
            <Image
              src="/images/trips/prayerflags.webp"
              alt="Trekkers resting beneath prayer flags on a Himalayan pass"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <p className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                &ldquo;A good guide shows you the mountain. A guardian brings you home.&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                Our promise on every trail
              </p>
            </div>
          </Reveal>

          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 90}
              className="group rounded-[2rem] border border-slate-100 bg-brand-mist p-7 transition-colors duration-500 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(90,31,140,0.35)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue text-xl text-white shadow-lg shadow-brand-purple/30 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-brand-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </Reveal>
          ))}
        </div>

        {/* Stats band */}
        <Reveal className="mt-5">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-purple via-brand-purple-dark to-brand-blue lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-brand-ink/10 px-6 py-10 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-white sm:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-2 text-sm font-medium uppercase tracking-[0.15em] text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
