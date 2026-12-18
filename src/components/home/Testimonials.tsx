import { FaStar } from "react-icons/fa6";
import { LuQuote } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedReviews } from "@/lib/public-data";

export async function Testimonials() {
  const testimonials = await getPublishedReviews(3);
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Traveller stories"
          title={
            <>
              Words from the <span className="italic text-brand-purple">trail</span>
            </>
          }
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="article"
              key={t.name}
              delay={i * 110}
              className={`relative flex flex-col rounded-[2rem] p-8 sm:p-10 ${
                i === 1
                  ? "bg-gradient-to-br from-brand-purple to-brand-blue text-white shadow-[0_30px_60px_-25px_rgba(90,31,140,0.6)] lg:-translate-y-6"
                  : "bg-brand-mist text-brand-ink"
              }`}
            >
              <LuQuote className={`text-5xl ${i === 1 ? "text-brand-gold-light" : "text-brand-purple/25"}`} />
              <div className="mt-4 flex gap-1 text-brand-gold-light" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }, (_, s) => (
                  <FaStar key={s} />
                ))}
              </div>
              <blockquote className={`mt-5 flex-1 text-lg leading-relaxed ${i === 1 ? "text-white/90" : "text-slate-700"}`}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className={`mt-8 flex items-center gap-4 border-t pt-6 ${i === 1 ? "border-white/20" : "border-slate-200"}`}>
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full font-display text-lg font-bold ${
                    i === 1 ? "bg-white text-brand-purple" : "bg-brand-purple text-white"
                  }`}
                >
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className={`text-sm ${i === 1 ? "text-white/70" : "text-slate-500"}`}>
                    {t.from} · {t.trip}
                  </span>
                </span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
