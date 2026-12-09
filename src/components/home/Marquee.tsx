import { marqueeWords } from "@/data/home";

/** Endless ribbon of destinations between the hero and the services. */
export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative overflow-hidden bg-brand-ink py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {words.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-2xl italic text-white/90 sm:text-3xl">{w}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-brand-gold-light">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-ink" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-ink" />
    </div>
  );
}
