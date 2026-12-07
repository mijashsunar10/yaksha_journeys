import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Emblem + wordmark. `light` is for dark/photo backgrounds. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`group flex items-center gap-3 ${className}`}>
      <Image
        src="/logo-emblem.png"
        alt=""
        width={468}
        height={390}
        priority
        className="h-10 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:-rotate-6 sm:h-12"
      />
      <span className="leading-none">
        <span className="block font-display text-[1.65rem] font-semibold tracking-tight sm:text-[1.85rem]">
          <span className={light ? "text-white" : "text-brand-purple"}>Yaksha</span>{" "}
          <span className={light ? "text-brand-gold-light" : "text-brand-blue"}>Journeys</span>
        </span>
        <span
          className={`mt-0.5 hidden text-[0.58rem] font-semibold uppercase tracking-[0.28em] sm:block ${
            light ? "text-white/60" : "text-brand-slate"
          }`}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
