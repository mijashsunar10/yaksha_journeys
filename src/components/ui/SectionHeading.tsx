import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/** Eyebrow + serif title + intro text, shared by every landing-page section. */
export function SectionHeading({ eyebrow, title, text, align = "center", tone = "light" }: Props) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <p
        className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${
          dark ? "text-brand-gold-light" : "text-brand-gold"
        }`}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-current" />}
      </p>
      <h2
        className={`mt-4 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.01em] text-balance sm:text-6xl ${
          dark ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-slate-600"}`}>{text}</p>
      )}
    </Reveal>
  );
}
