"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";

/**
 * Dummy photo set for the hero background. Swap for the company's own photos later.
 * `motion` picks one of the slow Ken Burns moves defined in globals.css.
 */
const SLIDES = [
  { src: "/images/trips/everest.webp", place: "Everest from Kala Patthar", motion: "kb-in-left" },
  { src: "/images/trips/amadablam.webp", place: "Ama Dablam, Khumbu", motion: "kb-out-right" },
  { src: "/images/trips/annapurna.webp", place: "Annapurna Base Camp", motion: "kb-in-up" },
  { src: "/images/trips/kailash.webp", place: "Mount Kailash, Tibet", motion: "kb-in-right" },
  { src: "/images/trips/gokyo.webp", place: "Gokyo Lakes", motion: "kb-out-left" },
  { src: "/images/trips/manaslu.webp", place: "Manaslu Circuit", motion: "kb-in-left" },
  { src: "/images/trips/prayerflags.webp", place: "Prayer flags on the trail", motion: "kb-in-up" },
] as const;

const INTERVAL = 6500; // time each photo is on screen
const MOTION = INTERVAL + 2500; // motion keeps going while the next photo fades in over it

/**
 * Full-bleed background slideshow: each photo slowly zooms/pans (Ken Burns)
 * and cross-fades into the next. Only the current, previous and next photo are
 * mounted, so the browser never downloads all seven at once.
 */
export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      setPrev(active);
      setActive((active + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearTimeout(id);
  }, [active, playing]);

  const next = (active + 1) % SLIDES.length;
  const slide = SLIDES[active];

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {SLIDES.map((s, i) => {
          const isActive = i === active;
          const isPrev = i === prev;
          const isNext = i === next;
          if (!isActive && !isPrev && !isNext) return null;
          return (
            <div
              key={s.src}
              className={`absolute inset-0 ${
                isActive
                  ? "z-10 animate-[hero-fade_1.8s_ease-out_both]"
                  : isPrev
                    ? "z-0 opacity-100"
                    : "z-0 opacity-0"
              }`}
            >
              <Image
                src={s.src}
                alt=""
                fill
                sizes="100vw"
                preload={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                className="object-cover will-change-transform"
                style={
                  isActive || isPrev
                    ? { animation: `${s.motion} ${MOTION}ms linear both`, animationPlayState: playing ? "running" : "paused" }
                    : undefined
                }
              />
            </div>
          );
        })}
      </div>

      {/* bottom-right: photo caption, progress and pause */}
      <div className="absolute bottom-6 right-5 z-20 flex items-center gap-4 sm:right-10">
        <div className="hidden text-right sm:block">
          <p key={slide.src} className="animate-[fade-up_0.8s_ease-out_both] text-xs font-medium text-white/85">
            {slide.place}
          </p>
          <div className="mt-2 flex justify-end gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show photo ${i + 1}: ${s.place}`}
                onClick={() => {
                  if (i === active) return;
                  setPrev(active);
                  setActive(i);
                }}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === active ? "w-7 bg-brand-gold-light" : "w-3 bg-white/35 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause background slideshow" : "Play background slideshow"}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-colors hover:bg-white/20"
        >
          {playing ? <LuPause /> : <LuPlay className="translate-x-px" />}
        </button>
      </div>
    </>
  );
}
