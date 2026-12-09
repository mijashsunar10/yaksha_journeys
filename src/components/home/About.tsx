import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuCompass, LuHeartHandshake, LuShieldCheck } from "react-icons/lu";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/data/home";
import { site } from "@/lib/site";

// TODO: swap the two photos for the founder / team and a real group photo from the company.
const PHOTO_MAIN = "/images/trips/prayerflags.webp";
const PHOTO_SMALL = "/images/trips/gokyo.webp";

const points = [
  { icon: LuCompass, title: "Local guides", text: "Born in the mountains we lead you through." },
  { icon: LuShieldCheck, title: "Safety first", text: "Licensed crew, insurance and rescue backup." },
  { icon: LuHeartHandshake, title: "Made for you", text: "Every itinerary shaped to your pace." },
];

/** Second section: who we are, with a photo collage and a stats band. */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-mist">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-purple/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-[24rem] w-[24rem] rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-[88rem] items-start gap-16 px-5 pb-36 pt-16 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pb-44 lg:pt-20">
        {/* Left: photo collage */}
        <Reveal className="relative mx-auto mt-8 w-full max-w-xl lg:mx-0">
          <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(20,11,36,0.5)]">
            <Image src={PHOTO_MAIN} alt="Prayer flags on a Himalayan trail" fill sizes="(min-width:1024px) 36vw, 78vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/40 to-transparent" />
          </div>

          <div className="absolute -bottom-10 right-0 aspect-[4/3] w-[55%] overflow-hidden rounded-[1.75rem] border-[6px] border-white shadow-[0_30px_60px_-25px_rgba(20,11,36,0.55)]">
            <Image src={PHOTO_SMALL} alt="Trekkers above Gokyo Lakes" fill sizes="(min-width:1024px) 26vw, 55vw" className="object-cover" />
          </div>

          {/* rotating years badge */}
          <div className="absolute -top-6 right-[14%] grid h-32 w-32 place-items-center rounded-full bg-white shadow-xl sm:h-36 sm:w-36">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]" aria-hidden="true">
              <defs>
                <path id="about-badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-brand-slate text-[8.5px] font-bold uppercase tracking-[0.32em]">
                <textPath href="#about-badge-circle">Trusted Himalayan experts ·</textPath>
              </text>
            </svg>
            <div className="text-center">
              <p className="font-display text-4xl font-bold leading-none text-brand-purple">{stats[0].value}+</p>
              <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-brand-gold">Years</p>
            </div>
          </div>

          {/* gold accent block behind */}
          <div className="absolute -bottom-4 -left-4 -z-10 h-40 w-40 rounded-[1.75rem] bg-[repeating-linear-gradient(135deg,var(--color-brand-gold-light)_0_2px,transparent_2px_10px)] opacity-60" />
        </Reveal>

        {/* Right: story */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
              <span className="h-px w-8 bg-current" />
              About {site.name}
            </p>
            <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.04] text-brand-ink text-balance sm:text-[3.4rem]">
              A Himalayan family,{" "}
              <em className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
                guarding your next journey
              </em>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
              {site.name} is a Kathmandu-based team of guides, porters and planners who grew up in these valleys.
              We run treks across Everest, Annapurna and Langtang, cultural tours of Nepal and the sacred Kailash
              Mansarovar Yatra, and we look after every detail from your visa to your last cup of tea on the trail.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <ul className="mt-9 grid gap-4 sm:grid-cols-3">
              {points.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="group rounded-2xl border border-brand-purple/10 bg-white/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/25 hover:shadow-[0_20px_40px_-20px_rgba(90,31,140,0.35)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue text-lg text-white transition-transform duration-300 group-hover:rotate-6">
                    <Icon aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-semibold text-brand-ink">{title}</p>
                  <p className="mt-1 text-sm leading-snug text-slate-500">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-purple py-2 pl-7 pr-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-purple-dark"
              >
                Plan with us
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gold-light text-brand-ink transition-transform group-hover:translate-x-1">
                  <LuArrowRight />
                </span>
              </Link>
              {/* TODO: founder's real name and signature */}
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-gold-light to-brand-gold font-display text-lg font-bold text-brand-ink">
                  Y
                </span>
                <div className="leading-tight">
                  <p className="font-display text-lg font-semibold italic text-brand-ink">Founder Name</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Founder &amp; CEO</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom: stats band with mountain ridge */}
      <div className="relative bg-gradient-to-r from-brand-purple-dark via-brand-purple to-brand-blue">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-full left-0 h-20 w-full text-brand-purple-dark sm:h-28"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="about-ridge" x1="0" x2="1">
              <stop offset="0" stopColor="var(--color-brand-purple-dark)" />
              <stop offset="0.5" stopColor="var(--color-brand-purple)" />
              <stop offset="1" stopColor="var(--color-brand-blue)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#about-ridge)"
            d="M0,120 L0,92 L120,70 L210,84 L330,38 L420,66 L520,30 L600,58 L700,12 L790,52 L880,40 L980,74 L1080,28 L1170,60 L1260,44 L1350,72 L1440,56 L1440,120 Z"
          />
        </svg>

        <div className="relative mx-auto grid max-w-[88rem] grid-cols-2 gap-y-10 px-5 py-14 sm:px-10 lg:grid-cols-4 lg:py-16">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className={`text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
              <p className="font-display text-5xl font-bold text-white sm:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold-light">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
