"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";

const SOURCES = { desktop: "/videos/hero-720.mp4", mobile: "/videos/hero-480.mp4" };
/** Skip the first seconds of the clip (on start and on every loop). */
const START_AT = 3;

/**
 * Background video that never slows the first paint:
 * the poster image renders immediately (and is the LCP element), the video file
 * only starts downloading after the page has finished loading, and it is skipped
 * entirely for data-saver users.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Data-saver users keep the still poster. Reduced-motion users still get the
    // video, because the visible pause button lets them stop it.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;

    const start = () => {
      video.src = window.matchMedia("(max-width: 767px)").matches ? SOURCES.mobile : SOURCES.desktop;
      video.load();
      video.play().catch(() => {});
      setEnabled(true);
    };
    const schedule = () =>
      "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300);

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => window.removeEventListener("load", schedule);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <video
          ref={ref}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = START_AT;
          }}
          onEnded={(e) => {
            e.currentTarget.currentTime = START_AT;
            e.currentTarget.play().catch(() => {});
          }}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-6 right-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:right-10"
        >
          {playing ? <LuPause /> : <LuPlay className="translate-x-px" />}
        </button>
      )}
    </>
  );
}
