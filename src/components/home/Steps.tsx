import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/data/home";

export function Steps() {
  return (
    <section className="relative overflow-hidden bg-brand-ink py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-purple/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl" />
      {/* contour lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
        <defs>
          <pattern id="contours" width="240" height="120" patternUnits="userSpaceOnUse">
            <path d="M0 60 Q60 20 120 60 T240 60" fill="none" stroke="white" />
            <path d="M0 90 Q60 50 120 90 T240 90" fill="none" stroke="white" />
            <path d="M0 30 Q60 -10 120 30 T240 30" fill="none" stroke="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contours)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="How it works"
          title={
            <>
              From first message to <span className="text-gold-gradient italic">summit selfie</span>
            </>
          }
        />
        <ol className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-6">
          <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px border-t-2 border-dashed border-white/20 md:block" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="relative text-center">
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-light font-display text-2xl font-bold text-brand-ink shadow-[0_0_0_8px_rgba(249,191,45,0.12)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
